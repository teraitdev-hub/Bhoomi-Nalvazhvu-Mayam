import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'inquiries.json');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN ? process.env.ALLOWED_ORIGIN.split(',') : true,
  })
);
app.use(express.json({ limit: '100kb' }));

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function saveInquiry(record) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing = [];
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    existing = JSON.parse(raw);
    if (!Array.isArray(existing)) existing = [];
  } catch {
    existing = [];
  }
  existing.unshift(record);
  await fs.writeFile(DATA_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function hasLiveGmailConfig() {
  const user = process.env.GMAIL_USER || '';
  const pass = process.env.GMAIL_APP_PASSWORD || '';
  return (
    user.includes('@') &&
    !user.includes('example.org') &&
    pass.trim().length >= 8 &&
    !pass.includes('xxxx')
  );
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    gmailConfigured: hasLiveGmailConfig(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/inquiries', async (_req, res) => {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    res.json({ inquiries: JSON.parse(raw) });
  } catch {
    res.json({ inquiries: [] });
  }
});

app.post('/api/inquiry', async (req, res) => {
  const { role = 'general', language = 'en', name = '', email = '', phone = '', organization = '', message = '' } =
    req.body || {};

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();

  if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || !cleanMessage) {
    return res.status(400).json({ error: 'Valid name, email, and message are required.' });
  }

  const inquiryId = `BNM-${Date.now().toString().slice(-6)}`;
  const record = {
    inquiryId,
    role: String(role),
    language: String(language),
    name: cleanName,
    email: cleanEmail,
    phone: String(phone).trim(),
    organization: String(organization).trim(),
    message: cleanMessage,
    createdAt: new Date().toISOString(),
    emailSent: false,
  };

  try {
    if (hasLiveGmailConfig()) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });

      const receiver = process.env.RECEIVER_EMAIL || process.env.GMAIL_USER;

      // 1. Notification Email to Bhoomi Team
      await transporter.sendMail({
        from: `"Bhoomi Nalvazhvu Mayam" <${process.env.GMAIL_USER}>`,
        to: receiver,
        replyTo: cleanEmail,
        subject: `[${inquiryId}] New ${record.role.toUpperCase()} Inquiry from ${cleanName}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e2420;">
            <h2 style="color: #1f3c30;">New Website Inquiry (${escapeHtml(inquiryId)})</h2>
            <p><strong>Category:</strong> ${escapeHtml(record.role)}</p>
            <p><strong>Language Selected:</strong> ${escapeHtml(record.language)}</p>
            <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(record.phone || 'Not provided')}</p>
            <p><strong>Organization / Village:</strong> ${escapeHtml(record.organization || 'Not provided')}</p>
            <hr />
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br/>')}</p>
          </div>
        `,
      });

      // 2. Automated Confirmation Email to Visitor
      await transporter.sendMail({
        from: `"Bhoomi Nalvazhvu Mayam" <${process.env.GMAIL_USER}>`,
        to: cleanEmail,
        subject: `Thank you for connecting with Bhoomi Nalvazhvu Mayam (${inquiryId})`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e2420;">
            <h2 style="color: #1f3c30;">Vanakkam ${escapeHtml(cleanName)},</h2>
            <p>Thank you for reaching out to <strong>Bhoomi Nalvazhvu Mayam</strong> (Bhoomi Network · KNA Foundation for Education).</p>
            <p>We have received your <strong>${escapeHtml(record.role)}</strong> inquiry (Reference ID: <strong>${escapeHtml(inquiryId)}</strong>), and our Tiruvannamalai team will respond to you soon.</p>
            <blockquote style="background:#f6f1e7;padding:12px;border-left:4px solid #5a7a28;">
              ${escapeHtml(cleanMessage).replace(/\n/g, '<br/>')}
            </blockquote>
            <p style="font-size: 13px; color: #505751;">Manikkal & Kurumapatti Villages, Chengam Taluk, Tiruvannamalai Dist., Tamil Nadu</p>
          </div>
        `,
      });

      record.emailSent = true;
    }

    await saveInquiry(record);
    return res.status(201).json({
      ok: true,
      inquiryId,
      emailSent: record.emailSent,
    });
  } catch (err) {
    console.error('Failed to process inquiry:', err);
    await saveInquiry(record).catch(() => {});
    return res.status(500).json({ error: 'Unable to send email right now. Please check server SMTP configuration.' });
  }
});

app.listen(PORT, () => {
  console.log(`Bhoomi Nalvazhvu Mayam API listening on http://localhost:${PORT}`);
  if (!hasLiveGmailConfig()) {
    console.log('Gmail SMTP is in TEST mode (submissions will be saved locally to server/data/inquiries.json).');
  }
});
