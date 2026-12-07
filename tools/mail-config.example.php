<?php
/**
 * Template for the private SMTP login used by public/send.php.
 *
 * DO NOT put the real file in public_html and DO NOT commit it.
 * On the server create it as:  /home/ausxsecurity.com.au/mail-config.php
 * (one level ABOVE public_html, so the web server never serves it).
 *
 * host/port come from your mail provider. Port 465 = SSL/TLS, port 587 = STARTTLS.
 * "user" is the mailbox login (usually the full address). "from" should be that mailbox.
 */
return [
    'host'      => 'mail.example.com',
    'port'      => 465,
    'user'      => 'info@ausxsecurity.com.au',
    'pass'      => 'PASTE-MAILBOX-PASSWORD-HERE',
    'from'      => 'info@ausxsecurity.com.au',
    'from_name' => 'AusX Security website',
];
