<?php
/**
 * AusX Security - website form mailer.
 *
 * Receives an enquiry or job application as JSON (sent by components/sendForm.js)
 * and emails it to the fixed address below, résumé / cover letter attached.
 * Replies {"ok":true} only when the mail was handed to the mail system.
 *
 * Security notes:
 *  - The recipient is fixed in this file. Nothing the visitor sends can change it.
 *  - POST only, same-site only (Origin/Referer checked), size-capped.
 *  - Only known fields are read, each length-limited, CR/LF stripped from anything
 *    that reaches a mail header (blocks header injection).
 *  - Attachments: .pdf/.doc/.docx only, checked by file signature as well as
 *    name, decoded strictly, never written to disk, never executed.
 *  - Mail goes out through authenticated SMTP. The login lives in
 *    ../mail-config.php, ABOVE the web root, so it is never served or committed.
 *  - Per-IP rate limit. Errors are logged server-side; visitors get a generic reply.
 */

declare(strict_types=1);

const MAIL_TO        = 'info@ausxsecurity.com.au';
const ALLOWED_HOSTS  = ['ausxsecurity.com.au', 'www.ausxsecurity.com.au'];
const MAX_BODY       = 14 * 1024 * 1024; // base64 adds a third; matches the 9MB file limit in the form
const MAX_FILE_BYTES = 9 * 1024 * 1024;
const MAX_FILES      = 2;
const RATE_LIMIT     = 8;    // emails actually sent ...
const RATE_WINDOW    = 3600; // ... per IP per hour
const BAD_LIMIT      = 40;   // rejected/invalid requests per IP per hour (stops probing)

// Fields we accept, label for the email, max length.
const FIELDS = [
    'name'         => ['Full name', 120],
    'company'      => ['Company', 160],
    'email'        => ['Email', 254],
    'phone'        => ['Phone', 40],
    'service'      => ['Service needed', 120],
    'location'     => ['Site suburb', 160],
    'postcode'     => ['Postcode', 4],
    'message'      => ['Details', 5000],
    'suburb'       => ['Suburb / location', 120],
    'licence'      => ['Security licence number', 60],
    'expiry'       => ['Licence expiry date', 20],
    'activities'   => ['Licence activities', 160],
    'position'     => ['Preferred position', 160],
    'experience'   => ['Years of security experience', 60],
    'availability' => ['Availability', 200],
    'consent'      => ['Consent given', 10],
];

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($body);
    exit;
}

function fail(int $status, string $code, string $log = ''): void
{
    if (in_array($status, [400, 403, 413, 422], true) && function_exists('bucket_add')) {
        bucket_add('bad', RATE_WINDOW);
    }
    if ($log !== '') {
        error_log('[send.php] ' . $code . ': ' . $log);
        // Private log above the web root (never served). No visitor data, only the reason.
        @file_put_contents(
            dirname(__DIR__) . '/send-errors.log',
            date('c') . ' ' . $status . ' ' . $code . ': ' . one_line(substr($log, 0, 300)) . "\n",
            FILE_APPEND | LOCK_EX
        );
    }
    respond($status, ['ok' => false, 'error' => $code]);
}

/** Single-line, control-character-free text: safe in a mail header. */
function one_line(string $s): string
{
    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s));
}

/** Body text: keep newlines and tabs, drop other control characters. */
function clean_text(string $s): string
{
    $s = str_replace(["\r\n", "\r"], "\n", $s);
    return trim((string) preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s));
}

function cut(string $s, int $max): string
{
    return function_exists('mb_substr') ? mb_substr($s, 0, $max, 'UTF-8') : substr($s, 0, $max);
}

// ---- method, origin, size ------------------------------------------------

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, 'method');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host   = strtolower((string) parse_url($origin, PHP_URL_HOST));
if ($host === '' || !in_array($host, ALLOWED_HOSTS, true)) {
    fail(403, 'origin', 'blocked origin "' . one_line(substr($origin, 0, 120)) . '"');
}

$length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > MAX_BODY) {
    fail(413, 'too large');
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || $raw === '') {
    fail(400, 'empty', 'empty body (check post_max_size)');
}
if (strlen($raw) > MAX_BODY) {
    fail(413, 'too large');
}

// ---- rate limit (per IP, file based, nothing personal stored) ------------
// Two buckets: emails really sent (tight) and rejected requests (loose), so a
// visitor who mistypes is not locked out, but probing and spam still are.

function bucket_path(string $name): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    return sys_get_temp_dir() . '/ausx_' . $name . '_' . hash('sha256', $ip . '|ausx-salt');
}

function bucket_recent(string $name, int $window): array
{
    $raw  = @file_get_contents(bucket_path($name));
    $prev = is_string($raw) ? json_decode($raw, true) : null;
    $now  = time();
    $hits = [];
    if (is_array($prev)) {
        foreach ($prev as $t) {
            if (is_int($t) && $t > $now - $window) {
                $hits[] = $t;
            }
        }
    }
    return $hits;
}

function bucket_add(string $name, int $window): void
{
    $path = bucket_path($name);
    $fh   = @fopen($path, 'c+');
    if (!$fh) {
        return;
    }
    if (flock($fh, LOCK_EX)) {
        $hits   = bucket_recent($name, $window);
        $hits[] = time();
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, json_encode($hits));
        flock($fh, LOCK_UN);
    }
    fclose($fh);
}

if (count(bucket_recent('sent', RATE_WINDOW)) >= RATE_LIMIT
    || count(bucket_recent('bad', RATE_WINDOW)) >= BAD_LIMIT) {
    fail(429, 'rate limit');
}

// ---- parse and validate ---------------------------------------------------

$data = json_decode($raw, true);
if (!is_array($data)) {
    fail(400, 'bad json');
}

$kind        = (($data['kind'] ?? '') === 'application') ? 'application' : 'enquiry';
$inFields    = is_array($data['fields'] ?? null) ? $data['fields'] : [];
$inFiles     = is_array($data['files'] ?? null) ? $data['files'] : [];

$clean = [];
foreach (FIELDS as $key => [$label, $max]) {
    if (!isset($inFields[$key]) || !is_scalar($inFields[$key])) {
        continue;
    }
    $value = cut(clean_text((string) $inFields[$key]), $max);
    if ($value !== '') {
        $clean[$key] = $value;
    }
}

$name  = one_line($clean['name'] ?? '');
$email = one_line($clean['email'] ?? '');
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(422, 'missing name or email');
}
if ($kind === 'enquiry' && empty($clean['message'])) {
    fail(422, 'missing message');
}
// Same rules as the form; the browser checks can be bypassed.
if (strlen($email) > 100) {
    fail(422, 'bad email');
}
if (isset($clean['phone']) && !preg_match('/^\+\d{1,4} \d{6,12}$/', $clean['phone'])) {
    fail(422, 'bad phone');
}
if (isset($clean['postcode']) && !preg_match('/^\d{4}$/', $clean['postcode'])) {
    fail(422, 'bad postcode');
}

// ---- attachments ----------------------------------------------------------

if (count($inFiles) > MAX_FILES) {
    fail(422, 'too many files');
}

$attachments = [];
foreach ($inFiles as $f) {
    if (!is_array($f) || !isset($f['name'], $f['data']) || !is_string($f['name']) || !is_string($f['data'])) {
        fail(422, 'bad file');
    }
    if ($kind !== 'application') {
        fail(422, 'files not allowed');
    }

    // Safe file name: base name only, limited characters.
    $fname = preg_replace('/[^A-Za-z0-9._ -]+/', '_', basename(str_replace('\\', '/', one_line($f['name']))));
    $fname = cut((string) $fname, 100);
    if (!preg_match('/\.(pdf|docx?)$/i', $fname)) {
        fail(422, 'file type not allowed');
    }

    $bin = base64_decode($f['data'], true);
    if ($bin === false || $bin === '' || strlen($bin) > MAX_FILE_BYTES) {
        fail(422, 'bad file data');
    }

    // Signature must match the extension: %PDF, OLE2 (.doc), ZIP (.docx).
    $ext  = strtolower(pathinfo($fname, PATHINFO_EXTENSION));
    $head = substr($bin, 0, 8);
    $ok = ($ext === 'pdf'  && strncmp($head, '%PDF', 4) === 0)
       || ($ext === 'doc'  && strncmp($head, "\xD0\xCF\x11\xE0\xA1\xB1\x1A\xE1", 8) === 0)
       || ($ext === 'docx' && strncmp($head, "PK\x03\x04", 4) === 0);
    if (!$ok) {
        fail(422, 'file content does not match type');
    }

    $mime = ['pdf' => 'application/pdf',
             'doc' => 'application/msword',
             'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'][$ext];
    $attachments[] = ['name' => $fname, 'mime' => $mime, 'bin' => $bin];
}

// ---- build the email (plain text + attachments) ---------------------------

$lines = [];
foreach (FIELDS as $key => [$label, $max]) {
    if (isset($clean[$key])) {
        $lines[] = $label . ': ' . $clean[$key];
    }
}
if ($attachments) {
    $lines[] = '';
    $lines[] = 'Attached: ' . implode(', ', array_column($attachments, 'name'));
}
$lines[] = '';
$lines[] = 'Sent from the AusX Security website.';
$text = implode("\n", $lines);

$subject = $kind === 'application'
    ? 'Security officer application - ' . $name
    : 'Security enquiry - ' . (isset($clean['company']) ? one_line($clean['company']) . ' / ' : '') . $name;
$subject = cut(one_line($subject), 150);

// ---- delivery settings (private file above the web root) -------------------
//
// Authenticated SMTP using ../mail-config.php: host, port, user, pass, from.
// Port 465 = implicit TLS; any other port (587) = STARTTLS.

$cfgFile = dirname(__DIR__) . '/mail-config.php';
try {
    $cfg = is_file($cfgFile) ? include $cfgFile : null;
} catch (Throwable $e) {
    // Log only where it broke, never the message: it could quote the token.
    fail(500, 'not configured', 'mail-config.php has a syntax error near line ' . $e->getLine());
}
if (!is_array($cfg) || empty($cfg['from'])) {
    fail(500, 'not configured', 'mail-config.php missing or incomplete (from)');
}
$from = one_line((string) $cfg['from']);
if (!filter_var($from, FILTER_VALIDATE_EMAIL)) {
    fail(500, 'not configured', 'mail-config.php: bad "from"');
}
$fromName = one_line((string) ($cfg['from_name'] ?? 'AusX Security website'));

foreach (['host', 'port', 'user', 'pass'] as $k) {
    if (empty($cfg[$k])) {
        fail(500, 'not configured', 'mail-config.php missing or incomplete (' . $k . ')');
    }
}
$subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$boundary = 'ausx_' . bin2hex(random_bytes(12));
$domain   = substr(strrchr($from, '@'), 1);
$headers  = [
    'Date: ' . date('r'),
    'From: AusX Security website <' . $from . '>',
    'To: ' . MAIL_TO,
    'Reply-To: ' . $email,
    'Subject: ' . $subject,
    'Message-ID: <' . bin2hex(random_bytes(10)) . '@' . $domain . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
];

$body  = "--$boundary\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
$body .= chunk_split(base64_encode($text)) . "\r\n";
foreach ($attachments as $a) {
    $body .= "--$boundary\r\n";
    $body .= 'Content-Type: ' . $a['mime'] . '; name="' . $a['name'] . "\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n";
    $body .= 'Content-Disposition: attachment; filename="' . $a['name'] . "\"\r\n\r\n";
    $body .= chunk_split(base64_encode($a['bin'])) . "\r\n";
}
$body .= "--$boundary--\r\n";

$message = implode("\r\n", $headers) . "\r\n\r\n" . $body;

/** Minimal authenticated SMTP over implicit TLS (port 465). Throws on any failure. */
function smtp_send(array $cfg, string $from, string $to, string $message): void
{
    $port     = (int) $cfg['port'];
    $implicit = ($port === 465);
    $ctx = stream_context_create(['ssl' => [
        'verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => (string) $cfg['host'],
    ]]);
    $fp  = @stream_socket_client(
        ($implicit ? 'ssl://' : 'tcp://') . $cfg['host'] . ':' . $port,
        $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx
    );
    if (!$fp) {
        throw new RuntimeException("connect failed: $errstr ($errno)");
    }
    stream_set_timeout($fp, 30);

    $read = function (array $ok) use ($fp): string {
        $reply = '';
        do {
            $line = fgets($fp, 1024);
            if ($line === false) {
                throw new RuntimeException('smtp: connection closed');
            }
            $reply .= $line;
        } while (strlen($line) >= 4 && $line[3] === '-');
        if (!in_array((int) substr($reply, 0, 3), $ok, true)) {
            throw new RuntimeException('smtp: unexpected reply: ' . trim($reply));
        }
        return $reply;
    };
    $cmd = function (string $line, array $ok) use ($fp, $read): string {
        fwrite($fp, $line . "\r\n");
        return $read($ok);
    };

    try {
        $read([220]);
        $cmd('EHLO ausxsecurity.com.au', [250]);
        if (!$implicit) {
            $cmd('STARTTLS', [220]);
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('smtp: STARTTLS failed');
            }
            $cmd('EHLO ausxsecurity.com.au', [250]);
        }
        $cmd('AUTH LOGIN', [334]);
        $cmd(base64_encode((string) $cfg['user']), [334]);
        $cmd(base64_encode((string) $cfg['pass']), [235]);
        $cmd('MAIL FROM:<' . $from . '>', [250]);
        $cmd('RCPT TO:<' . $to . '>', [250, 251]);
        $cmd('DATA', [354]);
        // Dot-stuff any line that starts with a dot, then end with <CRLF>.<CRLF>.
        $stuffed = preg_replace('/^\./m', '..', $message);
        fwrite($fp, $stuffed . "\r\n.\r\n");
        $read([250]);
        $cmd('QUIT', [221]);
    } finally {
        fclose($fp);
    }
}

try {
    smtp_send($cfg, $from, MAIL_TO, $message);
} catch (Throwable $e) {
    fail(502, 'send failed', $e->getMessage());
}

bucket_add('sent', RATE_WINDOW);
respond(200, ['ok' => true]);
