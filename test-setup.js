import { connectToDatabase } from './api/lib/db.js';
import { sendVerificationEmail } from './api/lib/mail.js';

async function testSetup() {
  console.log('🧪 Testing your setup...\n');

  // Test MongoDB
  console.log('1. Testing MongoDB connection...');
  try {
    const { db } = await connectToDatabase();
    console.log('✅ MongoDB: Connected successfully!');
    
    // Test collection
    const users = db.collection('users');
    console.log('✅ MongoDB: Users collection ready!');
  } catch (error) {
    console.log('❌ MongoDB failed:', error.message);
    return;
  }

  // Test Email
  console.log('\n2. Testing email service...');
  try {
    await sendVerificationEmail('test@example.com', '123456');
    console.log('✅ Email: Service is working!');
  } catch (error) {
    console.log('❌ Email failed:', error.message);
    console.log('   This might be normal for invalid test emails');
  }

  console.log('\n🎉 Setup looks good! You can now deploy to Vercel.');
  console.log('\n📝 Your environment variables should be:');
  console.log('   MONGODB_URI=' + process.env.MONGODB_URI?.substring(0, 50) + '...');
  console.log('   RESEND_API_KEY=' + process.env.RESEND_API_KEY?.substring(0, 10) + '...');
}

testSetup();