// utils/jwt.js
const jwt = require('jsonwebtoken')

// Generate JWT
export const generateToken = (user) => {
  const secret = process.env.SECRET_KEY || 'dev_super_secret_key_change_me';
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      email: user.email,
      userName: user.userName,
    },
    secret, // 🔑 from .env or fallback for dev
    { expiresIn: "60m" } // token expiry
  );
};

// Verify JWT
export const verifyToken = (token:string) => {
  try {
    const secret = process.env.SECRET_KEY || 'dev_super_secret_key_change_me';
    return jwt.verify(token, secret);
  } catch (err) {
    return null; // invalid/expired token
  }
};

// module.exports = { generateToken, verifyToken };

