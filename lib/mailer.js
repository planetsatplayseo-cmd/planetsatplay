/**
 * Enquiry handling.
 * - Always appends the enquiry to data/enquiries/enquiries.jsonl (so nothing is lost).
 * - If SMTP_* env vars are set, also emails it to ENQUIRY_TO (default info@planetsatplay.in).
 */
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const site = require('../config/site');

const file = path.join(__dirname, '..', 'data', 'enquiries', 'enquiries.jsonl');

let transport = null;
if (process.env.SMTP_HOST) {
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_PORT) === '465',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

async function handleEnquiry(form, ip) {
  const record = { ...form, ip, at: new Date().toISOString() };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, JSON.stringify(record) + '\n');

  if (!transport) return;
  const rows = Object.entries(form)
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 10px;font-weight:600">${esc(k)}</td><td style="padding:4px 10px">${esc(v)}</td></tr>`)
    .join('');
  await transport.sendMail({
    from: process.env.SMTP_FROM || `"${site.name} Website" <${process.env.SMTP_USER || site.email}>`,
    to: process.env.ENQUIRY_TO || site.email,
    replyTo: form.email || undefined,
    subject: `New consultation enquiry – ${form.name}${form.service ? ' – ' + form.service : ''}`,
    html: `<h2>New enquiry from planetsatplay.in</h2><table>${rows}</table>`,
  });
}

module.exports = { handleEnquiry };
