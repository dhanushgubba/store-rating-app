const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models');
const User = db.User;

router.post(
  '/signup',
  [
    body('name').isLength({ min: 3, max: 50 }),
    body('email').isEmail(),
    body('address').isLength({ min: 5, max: 100 }),
    body('password').isLength({ min: 8 }),
    body('role').isIn(['Normal User', 'Store Owner']),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, address, password, role } = req.body;
    try {
      let user = await User.findOne({ where: { email } });
      if (user) {
        return res
          .status(400)
          .json({ errors: [{ msg: 'User already exists' }] });
      }
      user = new User({
        name,
        email,
        address,
        password: await bcrypt.hash(password, 10),
        role,
      });
      await user.save();
      const token = jwt.sign({ id: user._id }, 'your_jwt_secret', {
        expiresIn: '1h',
      });
      res.status(201).json({ token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ errors: [{ msg: 'Server error' }] });
    }
  }
);

//Login Module
router.post(
  '/login',
  [body('email').isEmail(), body('password').exists(), body('role').exists()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password, role } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res
          .status(400)
          .json({ errors: [{ msg: 'Invalid credentials' }] });
      }
      // Check if role matches
      if (user.role !== role) {
        return res
          .status(400)
          .json({ errors: [{ msg: 'Role does not match for this user' }] });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res
          .status(400)
          .json({ errors: [{ msg: 'Invalid credentials' }] });
      }
      const token = jwt.sign(
        {
          id: user._id,
        },
        'your_jwt_secret',
        { expiresIn: '1h' }
      );
      res.json({ token, role: user.role });
    } catch (err) {
      console.error(err);
      res.status(500).json({ errors: [{ msg: 'Server error' }] });
    }
  }
);

module.exports = router;
