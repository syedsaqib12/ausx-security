/**
 * Sends a form to the mail relay (tools/mail-relay/Code.gs) as JSON and says,
 * truthfully, whether it was delivered.
 *
 * Résumés and cover letters travel inside the JSON as base64, which is why this
 * reads the form itself rather than posting it: a plain form post cannot be
 * answered, and an unanswered post is how this site ended up thanking people
 * for messages that went nowhere.
 *
 * The body goes as text/plain on purpose. application/json is not a "simple"
 * content type, so the browser would send a preflight OPTIONS request first,
 * and Apps Script web apps do not answer one. text/plain skips it, and the
 * script parses the string as JSON all the same.
 */

const readBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] || '');
    r.onerror = () => reject(new Error(`Could not read ${file.name}`));
    r.readAsDataURL(file);
  });

export async function sendForm(endpoint, kind, formEl, { timeoutMs = 60000 } = {}) {
  const data = new FormData(formEl);

  // A person never sees this field. A bot fills everything it can find, so
  // anything in it means junk: report success and send nothing.
  if (String(data.get('_honey') || '').trim()) return { ok: true, skipped: true };

  const fields = {};
  const files = [];

  for (const [key, value] of data.entries()) {
    if (key.startsWith('_')) continue;

    if (typeof File !== 'undefined' && value instanceof File) {
      if (value.size > 0) {
        files.push({
          field: key,
          name: value.name,
          type: value.type || 'application/octet-stream',
          data: await readBase64(value),
        });
      }
      continue;
    }

    // Several boxes under one name (availability) become one comma list.
    fields[key] = key in fields ? `${fields[key]}, ${value}` : String(value);
  }

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ kind, fields, files }),
      signal: ctl.signal,
    });

    let reply = null;
    try {
      reply = await res.json();
    } catch {
      /* an unreadable reply is a failure, not a success */
    }

    if (res.ok && reply && reply.ok === true) return { ok: true };

    console.warn('Mail relay did not accept the form:', reply?.error || res.status);
    return { ok: false, error: reply?.error || String(res.status) };
  } catch (err) {
    console.warn('Mail relay could not be reached:', err);
    return { ok: false, error: err?.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}
