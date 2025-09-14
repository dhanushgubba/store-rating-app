const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { User, Store, Rating } = require('../models');
const auth = require('../middleware/auth');
const bcrypt = require('bcryptjs');

// View all stores
router.get('/stores', auth('Normal User'), async (req, res) => {
  try {
    const stores = await Store.findAll({
      include: [
        {
          model: Rating,
          where: { userId: req.user.id },
          required: false,
          attributes: ['rating'],
        },
      ],
    });
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Submit or Update Rating
router.post(
  '/create-store',
  auth('Normal User'),
  [body('storeId').isInt(), body('rating').isInt({ min: 1, max: 5 })],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { storeId, rating } = req.body;
    try {
      const existingRating = await Rating.findOne({
        where: { userId: req.user.id, storeId },
      });
      if (existingRating) {
        existingRating.rating = rating;
        await existingRating.save();
        return res.json({ msg: 'Rating updated', rating: existingRating });
      }
      const newRating = await Rating.create({
        userId: req.user.id,
        storeId,
        rating,
      });
      res.json({ msg: 'Rating submitted', rating: newRating });
    } catch (err) {
      console.error(err);
      res.status(500).send('Server error');
    }
  }
);

// Update Password
router.put(
  '/update-password',
  auth('Normal User'),
  [body('password').isLength({ min: 8 })],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    try {
      const user = await User.findByPk(req.user.id);
      const hashedPassword = await bcrypt.hash(req.body.password, 10);
      user.password = hashedPassword;
      await user.save();
      res.json({ msg: 'Password updated successfully' });
    } catch (err) {
      console.error(err);
      res.status(500).send('Server error');
    }
  }
);

module.exports = router;
