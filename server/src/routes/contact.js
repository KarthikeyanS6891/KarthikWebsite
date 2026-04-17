const express = require('express');
const rateLimit = require('express-rate-limit');
const { sql, getPool } = require('../db');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again later.' },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body) {
  const errors = {};
  const name = (body.fullName || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const subject = (body.subject || '').trim();
  const message = (body.message || '').trim();

  if (name.length < 2 || name.length > 120) errors.fullName = 'Name is required (2-120 chars).';
  if (!EMAIL_REGEX.test(email) || email.length > 200) errors.email = 'A valid email is required.';
  if (phone && phone.length > 40) errors.phone = 'Phone is too long.';
  if (subject.length > 200) errors.subject = 'Subject is too long.';
  if (message.length < 10 || message.length > 4000) errors.message = 'Message must be 10-4000 chars.';

  return { errors, clean: { name, email, phone, subject, message } };
}

router.post('/', contactLimiter, async (req, res) => {
  const { errors, clean } = validate(req.body || {});
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, errors });
  }

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('FullName', sql.NVarChar(120), clean.name)
      .input('Email', sql.NVarChar(200), clean.email)
      .input('Phone', sql.NVarChar(40), clean.phone || null)
      .input('Subject', sql.NVarChar(200), clean.subject || null)
      .input('Message', sql.NVarChar(sql.MAX), clean.message)
      .input('SourceIp', sql.NVarChar(64), req.ip || null)
      .input('UserAgent', sql.NVarChar(400), (req.get('user-agent') || '').slice(0, 400))
      .query(`
        INSERT INTO dbo.ContactSubmissions
          (FullName, Email, Phone, Subject, Message, SourceIp, UserAgent)
        OUTPUT INSERTED.Id
        VALUES (@FullName, @Email, @Phone, @Subject, @Message, @SourceIp, @UserAgent);
      `);

    const id = result.recordset?.[0]?.Id;
    return res.status(201).json({ ok: true, id });
  } catch (err) {
    console.error('[contact] insert failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not save message. Please try again later.' });
  }
});

module.exports = router;
