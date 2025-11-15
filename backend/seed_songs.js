const mongoose = require('mongoose');
require('dotenv').config();
const Song = require('./models/Song');

const songs = [
  {
    title: "Demo Song 1",
    artist: "Artist A",
    album: "Melofy Hits",
    duration: "3:21",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Demo Song 2",
    artist: "Artist B",
    album: "Top Tracks",
    duration: "4:02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Melofy Theme",
    artist: "Melofy",
    album: "Single",
    duration: "2:45",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "New DJ Mix",
    artist: "DJ XYZ",
    album: "Remix Album",
    duration: "4:31",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    title: "Romantic Track",
    artist: "Singer AB",
    album: "Love Songs",
    duration: "3:50",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
  title: "Bollywood DJ Remix 2025",
  artist: "DJ Arjun",
  album: "Indian EDM Collection",
  duration: "4:55",
  url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Song.deleteMany({});
    await Song.insertMany(songs);
    console.log("Songs inserted successfully!");
    process.exit(0);
  })
  .catch(err => console.error(err));
