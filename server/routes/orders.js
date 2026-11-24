import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { sendOrderEmails } from '../utils/email.js';

const router = Router();

// Optional auth: guests have no token, logged-in users do
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(' ')[1];

  if (!token) {
    req.user = null; // guest — no token, proceed
    return next();
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

router.post('/send', optionalAuth, async (req, res) => {
  try {
    // Log the order first
    console.log('New order received:', {
      orderId: req.body.orderId,
      customer: req.body.shippingInfo?.email,
      guest: !req.user,
      total: req.body.cartTotal,
      items: req.body.items?.length
    });

    // Try to send emails but don't fail if email doesn't work
    try {
      await sendOrderEmails(req.body);
    } catch (emailErr) {
      console.error('Email failed but order is valid:', emailErr.message);
      // Continue - the order is still valid
    }

    res.json({ success: true, message: 'Order placed successfully' });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Failed to process order: ' + err.message });
  }
});

export default router;