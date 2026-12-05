/**
 * AusX Security — website form relay.
 *
 * Receives an enquiry or a job application from the website as JSON and emails
 * it to info@ausxsecurity.com.au, résumé and cover letter attached. This is the
 * whole "API": it replaces FormSubmit, whose activation never completed.
 *
 * It runs under whichever Google account deploys it, which becomes the sender
 * of the emails. Reply-To is set to the person who filled the form in, so
 * pressing Reply answers them, not the sender account.
 *
 * Setup is in tools/mail-relay/README.md.
 */

var TO = 'info@ausxsecurity.com.au';

// Whole request: base64 inflates a file by a third, so 9MB of files is ~12MB.
var MAX_BODY = 14 * 1024 * 1024;
var MAX_FILES = 2;
var ALLOWED = /\.(pdf|docx?)$/i;

var LABELS = {
  name: 'Full name',
  company: 'Company',
  email: 'Email',
  phone: 'Phone',
  service: 'Service needed',
  location: 'Site location',
  message: 'Details',
  suburb: 'Suburb / location',
  licence: 'Security licence number',
  expiry: 'Licence expiry date',
  activities: 'Licence activities',
  position: 'Preferred position',
  experience: 'Years of security experience',
  availability: 'Availability',
  consent: 'Consent given',
};

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

// Opening the web app URL in a browser lets you check it is deployed.
function doGet() {
  return reply({ ok: true, service: 'AusX form relay', to: TO });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (!raw) return reply({ ok: false, error: 'empty' });
    if (raw.length > MAX_BODY) return reply({ ok: false, error: 'too large' });

    var data = JSON.parse(raw);
    var kind = data.kind === 'application' ? 'application' : 'enquiry';
    var fields = data.fields || {};
    var files = Array.isArray(data.files) ? data.files : [];

    if (files.length > MAX_FILES) return reply({ ok: false, error: 'too many files' });

    // A person has a name, and a way to answer. Nothing else is required here;
    // the website has already checked its own fields.
    var from = String(fields.email || '').trim();
    var who = String(fields.name || '').trim();
    if (!who || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(from)) {
      return reply({ ok: false, error: 'missing name or email' });
    }

    var attachments = [];
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (!f || !f.name || !f.data || !ALLOWED.test(f.name)) {
        return reply({ ok: false, error: 'file type not allowed' });
      }
      attachments.push(
        Utilities.newBlob(Utilities.base64Decode(f.data), f.type || 'application/octet-stream', f.name)
      );
    }

    var order = Object.keys(fields);
    var text = [];
    var html = ['<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif">'];
    for (var k = 0; k < order.length; k++) {
      var key = order[k];
      var value = String(fields[key]).trim();
      if (!value) continue;
      var label = LABELS[key] || key;
      text.push(label + ': ' + value);
      html.push(
        '<tr><td style="border:1px solid #ccd;background:#f3f6fb;font-weight:bold;vertical-align:top">' +
          esc(label) +
          '</td><td style="border:1px solid #ccd;white-space:pre-wrap">' +
          esc(value) +
          '</td></tr>'
      );
    }
    html.push('</table>');

    var subject =
      kind === 'application'
        ? 'Security officer application — ' + who
        : 'Security enquiry — ' + (fields.company ? fields.company + ' / ' : '') + who;

    var note = attachments.length
      ? '\n\nAttached: ' + files.map(function (f) { return f.name; }).join(', ')
      : '';

    MailApp.sendEmail({
      to: TO,
      replyTo: from,
      subject: subject,
      body: text.join('\n') + note + '\n\nSent from the AusX Security website.',
      htmlBody:
        html.join('') +
        (note ? '<p>' + esc(note.trim()) + '</p>' : '') +
        '<p style="color:#667;font-size:12px">Sent from the AusX Security website.</p>',
      attachments: attachments,
      name: 'AusX Security website',
    });

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
