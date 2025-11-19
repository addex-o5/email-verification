import { connectToDatabase } from '../lib/db.js';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    let verificationCode;
    
    if (req.method === 'POST') {
      verificationCode = req.body.verificationCode;
    } else {
      verificationCode = req.query.code;
    }

    if (!verificationCode) {
      return res.status(400).json({ message: 'Verification code is required' });
    }

    const { db } = await connectToDatabase();

    // Find user with valid verification code
    const user = await db.collection('users').findOne({
      verificationCode,
      verificationExpires: { $gt: new Date() }
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired verification code' });
    }

    // Mark user as verified
    await db.collection('users').updateOne(
      { _id: user._id },
      { 
        $set: { 
          isVerified: true,
          verifiedAt: new Date()
        },
        $unset: {
          verificationCode: "",
          verificationExpires: ""
        }
      }
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id.toString(), email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // If GET request (link verification), redirect to success page
    if (req.method === 'GET') {
      return res.redirect(`/verification-success.html?token=${token}`);
    }

    // If POST request (code verification), return JSON
    res.json({
      message: 'Email verified successfully',
      token,
      user: { id: user._id, email: user.email }
    });

  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}