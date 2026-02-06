//this is create a funnction and then add await to awith other variable
let currentsong = new Audio();
async function getsongs() {
    let a = await fetch("http://127.0.0.1:5500/songs/");
    let response = await a.text();
    //it is used to show songs in folder and ussed inner html
    //with create div variable 

    let div = document.createElement("div");
    div.innerHTML = response;

    let as = div.getElementsByTagName("a");
    //create arry for songs
    let songs = [];

    for (let index = 0; index < as.length; index++) {
        let href = as[index].getAttribute("href");
        if (href.endsWith(".mp3")) {
            songs.push(href.split("/songs/")[1]);
        }
    }
    return songs;
}

const playmusic = (track) => {
    currentsong.src = "./songs/" + track;   // ✅ relative path
    currentsong.play();

    // Show track name
    document.querySelector(".songinfo").innerHTML = track.replaceAll("%20", " ");

    // Reset time display until metadata loads
    document.querySelector(".time").innerHTML = "00:00 / 00:00";
};

// Attach listeners ONCE
currentsong.addEventListener("loadedmetadata", () => {
    let duration = formatTime(currentsong.duration);
    document.querySelector(".time").innerHTML = `00:00 / ${duration}`;
});

currentsong.addEventListener("timeupdate", () => {
    let current = formatTime(currentsong.currentTime);
    let duration = formatTime(currentsong.duration);
    document.querySelector(".time").innerHTML = `${current} / ${duration}`;

    // Optional: move seekbar circle
    let progress = (currentsong.currentTime / currentsong.duration) * 100;
    document.querySelector(".circle").style.left = progress + "%";
});

// Utility function
function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    let minutes = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    if (secs < 10) secs = "0" + secs;
    return `${minutes}:${secs}`;
}


async function main() {
    let songs = await getsongs();
    console.log(songs);
    // Logs only the array

    let songsul = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songsul.innerHTML = songsul.innerHTML + `<Li>
                            <img class="invert" src="./images/music44.svg" alt="">
                            <div class= "info">
                                <div class="forfont"> ${song.replaceAll("%20", " ")}</div>
                                <div class="forfont">Dablesh</div>
                            </div>
                            <div class="playnow">
                                <span class="forfont">playnow</span>
                                <img class="invert" src="./images/playbutton2.svg" alt="">
                            </div>
        </Li>`;
        //this is used to print the whole inner html of song

    }


    //attach an event listner to each song
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML);
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim());
        });
    });
    //attach play puase

    let p24 = document.getElementById("p24");

    p24.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play();
            p24.src = "./images/wind.svg";   // show pause icon
        } else {
            currentsong.pause();
            p24.src = "./images/playbutton2.svg"; // show play icon
        }
    });
    //seekbar event
    document.querySelector(".seekbar").addEventListener("click", e => {
        const seekbar = e.currentTarget;
        const rect = seekbar.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const percent = (offsetX / rect.width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentsong.currentTime = (currentsong.duration * percent) / 100;
    });
    //playlist event
    document.querySelector(".ham").addEventListener("click", e => {
        document.querySelector(".left").style.left = "0"
    })

    //energy event
    document.querySelector(".energy").addEventListener("click", e => {
        document.querySelector(".left").style.left = "-120%"
    })
    let currentIndex = 0;


    //add event lisner to next and pre
    const prevBtn = document.getElementById("p23");
    const nextBtn = document.getElementById("p25");

    function playSong(index) {
        if (index < 0 || index >= songs.length) return;
        currentIndex = index;
        let track = songs[currentIndex];
        console.log("Playing:", track);
        currentsong.src = "./songs/" + track;
        currentsong.play();

        
    }
    prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            playSong(currentIndex - 1);

        }
        else {
            playSong(songs.length - 1);
        }
    });

    nextBtn.addEventListener("click", () => {
        if (currentIndex < songs.length - 1) {
            playSong(currentIndex + 1);

        }
        else { playSong(0); }
    });




}
main()