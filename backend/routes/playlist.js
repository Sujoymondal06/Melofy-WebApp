const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');

// CREATE PLAYLIST
router.post('/create', auth, async (req, res) => {
  try {
    const { name } = req.body;

    const user = await User.findById(req.userId);
    user.playlists.push({ name, songs: [] });

    await user.save();
    res.json(user.playlists);

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD SONG TO PLAYLIST
router.post('/add/:playlistIndex/:songId', auth, async (req, res) => {
  try {
    const { playlistIndex, songId } = req.params;

    const user = await User.findById(req.userId);
    const pl = user.playlists[playlistIndex];

    if(!pl) return res.status(400).json({ msg: "Playlist not found" });

    if(!pl.songs.includes(songId))
      pl.songs.push(songId);

    await user.save();

    res.json(pl);

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL PLAYLISTS
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate({ path: 'playlists.songs' });

    res.json(user.playlists || []);

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
