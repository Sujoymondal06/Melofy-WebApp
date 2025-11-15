const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
  title: String,
  artist: String,
  album: String,
  duration: String,
  url: String
});

module.exports = mongoose.model('Song', SongSchema);
