import { connectToDatabase } from '../lib/db.js';
import { sendVerificationEmail } from '../lib/mail.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const { db } = await connectToDatabase();

    // Find user
    const user = await db.collection('users').findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'Email is already verified' });
    }

    // Generate new verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    await db.collection('users').updateOne(
      { email },
      { 
        $set: { 
          verificationCode,
          verificationExpires: new Date(Date.now() + 24 * 60 * 60 * 1000)
        } 
      }
    );

    // Send verification email
    await sendVerificationEmail(email, verificationCode);

    res.json({ message: 'Verification code sent successfully' });

  } catch (error) {
    console.error('Resend verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}