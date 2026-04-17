const express = require('express');
const rateLimit = require('express-rate-limit');
const { pool } = require('../db.postgres');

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
    const result = await pool.query(
      `INSERT INTO contact_submissions
         (full_name, email, phone, subject, message, source_ip, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        clean.name,
        clean.email,
        clean.phone || null,
        clean.subject || null,
        clean.message,
        req.ip || null,
        (req.get('user-agent') || '').slice(0, 400) || null,
      ]
    );

    return res.status(201).json({ ok: true, id: result.rows[0].id });
  } catch (err) {
    console.error('[contact:pg] insert failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not save message. Please try again later.' });
  }
});

module.exports = router;
