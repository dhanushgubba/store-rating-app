const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { User, Store, Rating } = require('../models');
const auth = require('../middleware/auth');

// Add a new user
router.post(
  '/add-user',
  auth('Admin'),
  [
    body('name').isLength({ min: 3, max: 60 }),
    body('email').isEmail(),
    body('password').isLength({ min: 8 }),
    body('role').isIn(['Admin', 'Normal User', 'Store Owner']),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name, email, password, address, role } = req.body;
    try {
      let user = await User.findOne({ where: { email } });
      if (user) return res.status(400).json({ msg: 'User already exists' });

      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash(password, 10);

      user = await User.create({
        name,
        email,
        password: hashedPassword,
        address,
        role,
      });
      res.json({ msg: 'User added successfully', user });
    } catch (err) {
      console.error(err);
      res.status(500).send('Server error');
    }
  }
);

// Add a new store
router.post(
  '/add-store',
  auth('Admin'),
  [
    body('name').isLength({ min: 3, max: 60 }),
    body('email').isEmail(),
    body('address').isLength({ max: 400 }),
    body('ownerId').isInt(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name, email, address, ownerId } = req.body;
    try {
      const store = await Store.create({ name, email, address, ownerId });
      res.json({ msg: 'Store added successfully', store });
    } catch (err) {
      console.error(err);
      res.status(500).send('Server error');
    }
  }
);

// Admin dashboard: counts
router.get('/dashboard', auth('Admin'), async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
