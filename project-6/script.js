
var song = [
    "absolute-in-doubt",
    "crybaby",
    "drive-by",
    "drugz",
    "gucci-mane"
];

var a = document.querySelector(".a");
var b = document.querySelector(".b");
var c = document.querySelector(".c");
var d = document.querySelector(".d");
var e = document.querySelector(".e");
var audio;


a.addEventListener("click", function() {
 if (audio) {
        if (!audio.paused) {
            audio.pause();
            location.reload();
        } else {
            audio.play();
        }
    } else {
        audio = new Audio("./music/" + song[0] + ".mp3");
        audio.play();
    }

});

b.addEventListener("click", function() {
 if (audio) {
        if (!audio.paused) {
            audio.pause();
            location.reload();
        } else {
            audio.play();
        }
    } else {
        audio = new Audio("./music/" + song[1] + ".mp3");
        audio.play();
    }

});

c.addEventListener("click", function() {
 if (audio) {
        if (!audio.paused) {
            audio.pause();
            location.reload();
        } else {
            audio.play();
        }
    } else {
        audio = new Audio("./music/" + song[2] + ".mp3");
        audio.play();
    }

});

d.addEventListener("click", function() {
 if (audio) {
        if (!audio.paused) {
            audio.pause();
            location.reload();
        } else {
            audio.play();
        }
    } else {
        audio = new Audio("./music/" + song[3] + ".mp3");
        audio.play();
    }

});

e.addEventListener("click", function() {
 if (audio) {
        if (!audio.paused) {
            audio.pause();
            location.reload();
        } else {
            audio.play();
        }
    } else {
        audio = new Audio("./music/" + song[4] + ".mp3");
        audio.play();
    }

});
