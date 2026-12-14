
const songs = {
    opening: "opening.mp3",
    accept: "accept.mp3",
    reject: "reject.mp3"
};

let currentAudio = null;

function playMusic(type) {
    const songPath = songs[type];

    if (!songPath) {
        console.error("Song not found:", type);
        return;
    }

    // Stop previous song
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    // Play selected song
    currentAudio = new Audio(songPath);
    currentAudio.loop = true;
    currentAudio.volume = 0.7;

    currentAudio.play().catch(error => {
        console.error("Music playback failed:", error);
        alert("Song play nahi ho saka. MP3 file ka name aur location check karo.");
    });
}

function stopMusic() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
}
