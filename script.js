const songs = [
    {
        title: "Cold Shoulder",
        artist: "Drake",
        src: "audio/Cold Shoulder.mp3",
        cover: "images/Cold shouulder.jpg"
    },
    {
        title: "505",
        artist: "Arctic Monkeys",
        src: "audio/505.mp3",
        cover: "images/505.jpg"
    },
    {
        title: "Haunted",
        artist: "Beyoncé",
        src: "audio/Haunted.mp3",
        cover: "images/haunted.webp"
    }
];

// ELEMENTS

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("song-title");
const artist = document.getElementById("artist");

const playButton = document.getElementById("play");
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");
const playlistTitle = document.getElementById("playlist-title");
const trackCount = document.getElementById("track-count");

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const navLinks = document.querySelectorAll(".nav-link");

// PLAYER VARIABLES

let currentSong = 0;
let currentView = "discover";
let recentlyPlayed = [];

audio.volume = Number(volume.value);

// LOAD SONG

function loadSong(index) {
    const song = songs[index];

    songTitle.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    displayPlaylist();
}

// PLAY SONG

function playSong(index) {
    currentSong = index;
    loadSong(currentSong);
    audio.play();
}

// PLAY AND PAUSE

playButton.addEventListener("click", function() {

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }

});

audio.addEventListener("play", function() {
    playButton.textContent = "Ⅱ";
});

audio.addEventListener("pause", function() {
    playButton.textContent = "▶";
});

// RECORD RECENTLY PLAYED SONGS

audio.addEventListener("play", function() {

    recentlyPlayed = recentlyPlayed.filter(function(index) {
        return index !== currentSong;
    });

    recentlyPlayed.unshift(currentSong);

    if (currentView === "recent") {
        displayPlaylist();
    }

});

// NEXT SONG

nextButton.addEventListener("click", function() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    playSong(currentSong);

});

// PREVIOUS SONG

prevButton.addEventListener("click", function() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    playSong(currentSong);

});

// AUTOPLAY NEXT SONG

audio.addEventListener("ended", function() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    playSong(currentSong);

});

// SONG DURATION

audio.addEventListener("loadedmetadata", function() {
    duration.textContent = formatTime(audio.duration);
});

// UPDATE PROGRESS

audio.addEventListener("timeupdate", function() {

    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }

    currentTime.textContent = formatTime(audio.currentTime);

});

// SEEK THROUGH SONG

progress.addEventListener("input", function() {

    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }

});

// FORMAT TIME

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" + String(remainingSeconds).padStart(2, "0");

}

// VOLUME

volume.addEventListener("input", function() {
    audio.volume = Number(volume.value);
});

// DISPLAY PLAYLIST

function displayPlaylist() {

    playlist.innerHTML = "";

    let visibleSongs = [];

    if (currentView === "recent") {
        visibleSongs = recentlyPlayed.map(function(index) {
            return {
                song: songs[index],
                index: index
            };
        });
    } else {
        visibleSongs = songs.map(function(song, index) {
            return {
                song: song,
                index: index
            };
        });
    }

    if (currentView === "discover") {
        playlistTitle.innerHTML = "Discover<span>.</span>";
        trackCount.textContent = songs.length + " TRACKS · YOUR COLLECTION";
    }

    if (currentView === "library") {
        playlistTitle.innerHTML = "Your Library<span>.</span>";
        trackCount.textContent = songs.length + " TRACKS · YOUR COLLECTION";
    }

    if (currentView === "recent") {
        playlistTitle.innerHTML = "Recently Played<span>.</span>";
        trackCount.textContent = recentlyPlayed.length + " RECENT TRACKS";
    }

    if (visibleSongs.length === 0) {

        playlist.innerHTML = `
            <p class="empty-message">
                Nothing here yet.<br>
                Start listening to discover your recent tracks.
            </p>
        `;

        return;
    }

    visibleSongs.forEach(function(item) {

        const song = item.song;
        const index = item.index;

        const songItem = document.createElement("div");

        songItem.classList.add("playlist-song");

        songItem.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <div>
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>
        `;

        if (index === currentSong) {
            songItem.classList.add("active");
        }

        songItem.addEventListener("click", function() {
            playSong(index);
        });

        playlist.appendChild(songItem);

    });

}

// NAVIGATION

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        navLinks.forEach(function(navLink) {
            navLink.classList.remove("active");
        });

        link.classList.add("active");

        currentView = link.dataset.view;

        displayPlaylist();

        sidebar.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// HAMBURGER MENU

menuToggle.addEventListener("click", function() {

    sidebar.classList.toggle("menu-open");

    const menuIsOpen = sidebar.classList.contains("menu-open");

    menuToggle.setAttribute("aria-expanded", menuIsOpen);

    menuToggle.textContent = menuIsOpen ? "✕" : "☰";

});

// INITIALIZE PLAYER

loadSong(currentSong);
displayPlaylist();