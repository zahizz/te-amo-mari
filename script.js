const songs = [
  {
    title: "La melodia",
    artist: "Joey Montana",
    file: "music/song1.mp3",
    cover: "img/foto1.jpg"
  },
  {
    title: "All of Me",
    artist: "John Legend",
    file: "music/song2.mp3",
    cover: "img/foto2.jpg"
  },
  {
    title: "Te amo y mas",
    artist: "El libro de la vida",
    file: "music/song3.mp3",
    cover: "img/foto3.jpg"
  }
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const title = document.getElementById("player-title");
const artist = document.getElementById("player-artist");
const cover = document.querySelector(".player-cover");
const playingName = document.getElementById("playing-name");
const time = document.getElementById("time");
const cassette = document.getElementById("cassetteFallback");

let current = 0;

function setCassettePlaying(isPlaying) {
  if (cassette) {
    cassette.classList.toggle("playing", isPlaying);
  }
}

function loadSong(index) {
  current = index;
  const song = songs[current];

  title.textContent = song.title;
  artist.textContent = song.artist;
  playingName.textContent = song.title;
  cover.src = song.cover;
  audio.src = song.file;

  document.querySelectorAll(".song").forEach((el, i) => {
    el.classList.toggle("active", i === current);
  });
}

function togglePlay() {
  if (audio.paused) {
    audio.play().then(() => {
      playBtn.textContent = "Ⅱ";
      setCassettePlaying(true);
    }).catch(() => {
      alert("Pon tu archivo MP3 en la carpeta music y revisa el nombre del archivo.");
    });
  } else {
    audio.pause();
    playBtn.textContent = "▶";
    setCassettePlaying(false);
  }
}

function nextSong() {
  loadSong((current + 1) % songs.length);
  audio.play().then(() => {
    playBtn.textContent = "Ⅱ";
    setCassettePlaying(true);
  }).catch(() => {});
}

function previousSong() {
  loadSong((current - 1 + songs.length) % songs.length);
  audio.play().then(() => {
    playBtn.textContent = "Ⅱ";
    setCassettePlaying(true);
  }).catch(() => {});
}

playBtn.addEventListener("click", togglePlay);
document.getElementById("nextBtn").addEventListener("click", nextSong);
document.getElementById("prevBtn").addEventListener("click", previousSong);

document.querySelectorAll(".song-button").forEach(button => {
  button.addEventListener("click", e => {
    const index = Number(e.currentTarget.closest(".song").dataset.index);
    loadSong(index);
    togglePlay();
  });
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progress.value = (audio.currentTime / audio.duration) * 100;

  const min = Math.floor(audio.currentTime / 60);
  const sec = Math.floor(audio.currentTime % 60).toString().padStart(2, "0");
  time.textContent = `${min}:${sec}`;
});

progress.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("pause", () => {
  if (!audio.ended) setCassettePlaying(false);
});

audio.addEventListener("play", () => {
  setCassettePlaying(true);
});

audio.addEventListener("ended", nextSong);

loadSong(0);
setCassettePlaying(false);
