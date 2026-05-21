let audio = document.getElementById("audio");
let playBtn = document.getElementById("playBtn");
let nextBtn = document.getElementById("nextBtn");
let prevBtn = document.getElementById("prevBtn");
let songName = document.getElementById("songName");
let progressBar = document.getElementById("progressBar");
let currentTimeEl = document.getElementById("currentTime");
let durationEl = document.getElementById("duration");
let songListDiv = document.getElementById("songList");

let songs = [
    {
        name: "Kesariya",
        file: "Kesariya (Dance Mix)_320(PagalWorldl).mp3"
    },
    {
        name: "Lab Pe Aati Hai Dua",
        file: "lab pe aati hai - child voice.mp3"
    },
    {
        name: "Papa Meri Jaan",
        file: "Papa Meri Jaan (Animal)-(Mr-Jat.in).mp3"
    }
];

let currentIndex = 0;

/* AUTO SONG LIST */
songs.forEach((song, index) => {
    let div = document.createElement("div");
    div.classList.add("song-item");
    div.innerText = "🎵 " + song.name;
    div.onclick = () => playSong(index);
    songListDiv.appendChild(div);
});

/* PLAY SONG */
function playSong(index){
    currentIndex = index;
    audio.src = songs[index].file;
    songName.innerText = songs[index].name;
    audio.play();
    playBtn.innerText = "⏸";
}

/* PLAY / PAUSE */
playBtn.onclick = () => {
    if(audio.paused){
        audio.play();
        playBtn.innerText = "⏸";
    } else {
        audio.pause();
        playBtn.innerText = "▶";
    }
};

/* NEXT */
nextBtn.onclick = () => {
    currentIndex = (currentIndex + 1) % songs.length;
    playSong(currentIndex);
};

/* PREVIOUS */
prevBtn.onclick = () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    playSong(currentIndex);
};

/* PROGRESS BAR */
audio.addEventListener("timeupdate", () => {
    progressBar.max = audio.duration;
    progressBar.value = audio.currentTime;

    currentTimeEl.innerText = formatTime(audio.currentTime);
    durationEl.innerText = formatTime(audio.duration);
});

/* SEEK */
progressBar.oninput = () => {
    audio.currentTime = progressBar.value;
};

function formatTime(time){
    if(isNaN(time)) return "0:00";
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
}
