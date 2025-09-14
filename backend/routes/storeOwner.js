const express = require('express');
const router = express.Router();
const { Store, Rating, User } = require('../models');
const auth = require('../middleware/auth');

// Get ratings for the store owned by logged-in owner
router.get('/my-store-ratings', auth('Store Owner'), async (req, res) => {
  try {
    // Find the store owned by this owner
    const store = await Store.findOne({ where: { ownerId: req.user.id } });
    if (!store) return res.status(404).json({ msg: 'Store not found' });

    // Get all ratings for this store, including user info
    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }],
    });

    // Calculate average rating
    const avgRating =
      ratings.reduce((sum, r) => sum + r.rating, 0) / (ratings.length || 1);

    res.json({ store, ratings, averageRating: avgRating.toFixed(2) });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Update password
const bcrypt = require('bcryptjs');
router.put('/update-password', auth('Store Owner'), async (req, res) => {
  const { password } = req.body;
  if (!password || password.length < 8)
    return res
      .status(400)
      .json({ msg: 'Password must be at least 8 characters' });

  try {
    const owner = await Store.findOne({ where: { ownerId: req.user.id } });
    if (!owner) return res.status(404).json({ msg: 'Owner not found' });

    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.findByPk(req.user.id);
    user.password = hashedPassword;
    await user.save();

    res.json({ msg: 'Password updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
