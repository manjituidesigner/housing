// Auth controller with Firebase
const admin = require('../config/firebase');
const User = require('../models/User');

exports.register = async (req, res) => {
  const { name, email, password, phone, role } = req.body;
  try {
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name,
      phoneNumber: phone,
    });
    // Save additional data to MongoDB
    const user = new User({ _id: userRecord.uid, name, email, phone, role });
    await user.save();
    res.status(201).json({ message: 'User registered', uid: userRecord.uid });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  // For login, client should authenticate with Firebase and send ID token
  const { idToken } = req.body;
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const uid = decodedToken.uid;
    const user = await User.findById(uid);
    res.json({ user, token: idToken });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};