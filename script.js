
// DIGITAL CLOCK


function updateClock(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

// Update every second
setInterval(updateClock, 1000);

// Run immediately
updateClock();



// STOPWATCH

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// Display Stopwatch
function updateStopwatch(){

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");

    document.getElementById("stopwatch").textContent =
        `${h}:${m}:${s}`;
}

// Start Stopwatch
document.getElementById("startBtn")
.addEventListener("click", function(){

    if(timer !== null){
        return;
    }

    timer = setInterval(function(){

        seconds++;

        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        if(minutes === 60){
            minutes = 0;
            hours++;
        }

        updateStopwatch();

    },1000);

});

// Stop Stopwatch
document.getElementById("stopBtn")
.addEventListener("click", function(){

    clearInterval(timer);

    timer = null;

});

// Reset Stopwatch
document.getElementById("resetBtn")
.addEventListener("click", function(){

    clearInterval(timer);

    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateStopwatch();

});