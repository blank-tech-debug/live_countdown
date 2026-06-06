// 1. MASTER TIMING ENGINE
function launchDeckClock() {
    // Lock explicit milestone: Tuesday, June 9th at 12:00:00 PM (Lunch time target Window)
    const releaseTarget = new Date("June 9, 2026 12:00:00").getTime();

    const ticker = setInterval(function() {
        const timestampNow = new Date().getTime();
        const gap = releaseTarget - timestampNow;

        // Break down execution units
        const days = Math.floor(gap / (1000 * 60 * 60 * 24));
        const hours = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((gap % (1000 * 60)) / 1000);

        // Normalize spacing strings layouts
        const dd = days < 10 ? "0" + days : days;
        const hh = hours < 10 ? "0" + hours + "h" : hours + "h";
        const mm = minutes < 10 ? "0" + minutes + "m" : minutes + "m";
        const ss = seconds < 10 ? "0" + seconds + "s" : seconds + "s";

        document.getElementById("deck-clock").innerText = `${dd}d : ${hh} : ${mm} : ${ss}`;

        if (gap < 0) {
            clearInterval(ticker);
            document.getElementById("deck-clock").innerText = "TRACK OUT NOW 🎧";
        }
    }, 1000);
}
// Run clock initialization immediately on startup
launchDeckClock();


// 2. SONG LYRIC TEXT DATABANKS PROPS
const trackLyrics = [
    "🎵 Tracking a perfect day... Checking the weather.",
    "🎵 June 6th po ngayon, at chine-check ko po ang calendar...",
    "🎵 3 days from now, may napansin akong perfect na day for us to spend time together after a long time.",
    "🎵 Switching to master track..."
];


// 3. AUDIO PLAYBACK ENGINE CORE CONTROLLER
function startAudioTrack() {
   const song = document.getElementById("mySong"); 
    song.volume = 0.3;                            
    song.play();
    
    document.getElementById("panel-start").classList.add("hidden");
    document.getElementById("panel-playing").classList.remove("hidden");
    
    // Make the vinyl disc turn dynamically
    const record = document.getElementById("vinyl-record");
    record.classList.add("spin-active");

    // Cycle through custom lyric buffers
    const subtitleDisplay = document.getElementById("lyrics-stream");
    let currentLine = 0;

    function runLyricTimeline() {
        if (currentLine < trackLyrics.length) {
            subtitleDisplay.innerText = trackLyrics[currentLine];
            currentLine++;
            setTimeout(runLyricTimeline, 2600); // Wait 2.6 seconds per lyric line
        } else {
            // Drop the actual confirmation box panel
            document.getElementById("panel-playing").classList.add("hidden");
            document.getElementById("panel-proposal").classList.remove("hidden");
            
            // Alter track text fields mapping metadata logs
            document.getElementById("track-title").innerText = "TRACK 1: 'The Invitation Drop'";
            document.getElementById("track-artist").innerText = "Status: Waiting po sa reply niyo...";
        }
    }
    
    // Trigger initial sub-routine after a brief layout buffer delay
    setTimeout(runLyricTimeline, 600);
}


// 4. DIZZY VINYL SPINNING "NO" BUTTON SYSTEM
function spinAwayNo() {
    const noBtn = document.getElementById("no-btn");
    const record = document.getElementById("vinyl-record");
    
    // Temporarily accelerate the record animation to make it look crazy
    record.style.animationDuration = "0.4s";

    // Compute localized random shifts to bounce the button away completely
    const offsetRangeX = Math.floor(Math.random() * 120) - 60;
    const offsetRangeY = Math.floor(Math.random() * 80) - 60;

    noBtn.style.transform = `translate(${offsetRangeX}px, ${offsetRangeY}px)`;
    
    // Reset spin pace velocity back to baseline values shortly after
    setTimeout(() => {
        record.style.animationDuration = "3s";
    }, 500);
}


// 5. TRACK BOOKING COMPLETION RESOLUTION
function confirmBooking() {
    document.getElementById("panel-proposal").classList.add("hidden");
    document.getElementById("panel-success").classList.remove("hidden");

    document.getElementById("track-title").innerText = "TRACK 1: 'Tuesday Secured! 🥰'";
    document.getElementById("track-artist").innerText = "Status: THANK YOU MY BABY";

    // Spawn elegant ambient music notes floating up the display area
    setInterval(dropMusicSparkles, 70);
}

function dropMusicSparkles() {
    const container = document.getElementById("waves-container");
    const particle = document.createElement("div");
    particle.className = "sparkle-note";
    
    const elements = ['🎵', '✨', '🎶', '💖', '🎹'];
    particle.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration = (Math.random() * 1.5 + 2) + "s";
    
    container.appendChild(particle);

    setTimeout(() => { particle.remove(); }, 3200);
}