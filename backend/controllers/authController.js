const { User } = require('../models/userModel');
const bcrypt = require('bcrypt');

const login = async function (req, res) {
  const { email, password } = req.body || {};

  // Basic validation

  if (!email || !password) {
    return res
      .status(400)
      .json({ status: 'fail', message: 'All fields required' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ status: 'fail', message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        status: 'fail',
        message: 'Invalid email address and password',
      });
    }

    const { password: _, ...safeUser } = user.toObject();

    return res.status(200).json({
      status: 'success',
      message: 'Login successful',
      user: safeUser,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Server error' });
  }
};

module.exports = { login };
