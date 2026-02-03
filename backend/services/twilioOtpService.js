// Twilio OTP Service
const twilio = require('twilio');
require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
const otpValidity = parseInt(process.env.TWILIO_OTP_VALIDITY) || 600; // 10 minutes

const client = twilio(accountSid, authToken);

// Generate a random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP via SMS
const sendOTP = async (phoneNumber, otp) => {
  try {
    const message = await client.messages.create({
      body: `Your Rently verification code is: ${otp}. This code expires in ${otpValidity / 60} minutes.`,
      from: twilioPhoneNumber,
      to: phoneNumber,
    });
    console.log(`OTP sent successfully. SID: ${message.sid}`);
    return {
      success: true,
      message: 'OTP sent successfully',
      messageSid: message.sid,
    };
  } catch (error) {
    console.error('Error sending OTP:', error);
    throw new Error(`Failed to send OTP: ${error.message}`);
  }
};

// Verify OTP (simple comparison - for production, use better storage)
const verifyOTP = (storedOTP, providedOTP) => {
  return storedOTP === providedOTP;
};

module.exports = {
  generateOTP,
  sendOTP,
  verifyOTP,
};