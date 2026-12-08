
// YOUR SONGS
const songs = [
    {
        title: "Drive-By",
        file: "Drive-By.mp3"
    },
    {
        title: "Gucci Mane",
        file: "Gucci-Mane.mp3"
    },
    {
        title: "drugz",
        file: "drugz.mp3"
    },
    {
        title: "Absolute in Doubt",
        file: "Absolute-in-Doubt.mp3"
    },
    {
        title: "Crybaby",
        file: "Crybaby.mp3"
    }
];

let currentSong = 0;

const audio = document.querySelector("#audio");
const title = document.querySelector("#song-title");

const playButton = document.querySelector("#play-pause");
const nextButton = document.querySelector("#next");
const previousButton = document.querySelector("#previous");




// DISPLAY SONG TITLE
function displaySong() {
    title.textContent = songs[currentSong].title;
}


// LOAD SONG
function loadSong() {
    displaySong();

    audio.src = songs[currentSong].file;
    audio.load();

    playButton.textContent = "▶";
    progress.value = 0;
}


// PLAY SONG
function playSong() {
    audio.play().catch(error => {
        console.error("Could not play song:", error);
    });
}


// PLAY / PAUSE BUTTON
playButton.addEventListener("click", function() {

    if (audio.paused) {
        playSong();
    } else {
        audio.pause();
    }

});


// CHANGE BUTTON SYMBOL
audio.addEventListener("play", function() {
    playButton.textContent = "⏸";
});

audio.addEventListener("pause", function() {
    playButton.textContent = "▶";
});


// NEXT SONG
function nextSong() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong();
    playSong();
}


// PREVIOUS SONG
function previousSong() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong();
    playSong();
}


// NEXT AND PREVIOUS BUTTONS
nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);


// KEYBOARD ARROWS
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
        nextSong();
    }

    if (event.key === "ArrowLeft") {
        previousSong();
    }

    if (event.code === "Space") {
        event.preventDefault();

        if (audio.paused) {
            playSong();
        } else {
            audio.pause();
        }
    }

});




// AUTOMATICALLY PLAY NEXT SONG
audio.addEventListener("ended", nextSong);


// START IPOD
loadSong();