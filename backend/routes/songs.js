const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');

// LIST + SEARCH SONGS
router.get('/', async (req, res) => {
  try {
    const q = req.query.q;

    const filter = q ? {
      $or: [
        { title: new RegExp(q, 'i') },
        { artist: new RegExp(q, 'i') },
        { album: new RegExp(q, 'i') }
      ]
    } : {};

    const songs = await Song.find(filter).limit(200);
    res.json(songs);

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD/REMOVE FAVOURITE
router.post('/favourite/:songId', auth, async (req, res) => {
  try {
    const songId = req.params.songId;
    const user = await User.findById(req.userId);

    const index = user.favourites.findIndex(id => id.toString() === songId);

    if(index === -1) user.favourites.push(songId);
    else user.favourites.splice(index, 1);

    await user.save();

    res.json({ favourites: user.favourites });

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// GET FAVOURITES
router.get('/favourites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('favourites');
    res.json(user.favourites || []);

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
