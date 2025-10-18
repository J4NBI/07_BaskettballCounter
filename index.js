//Buttons

let homePoints = document.getElementById("home-points");
let guestPoints = document.getElementById("guest-points");


let countHome = 0;
let countGuest = 0;


function showCountHome(){
    homePoints.textContent = countHome;
}
function showCountGuest(){
    guestPoints.textContent = countGuest;
}

function homeAdd1(){
    countHome++;
    showCountHome();
    
}
function homeAdd2(){
    countHome +=2;
    showCountHome();
    
}

function homeAdd3(){
    countHome += 3;
    showCountHome();
    
}

function guestAdd1(){
    console.log('click')
    countGuest++;
    showCountGuest();
    
}
function guestAdd2(){
    countGuest +=2;
    showCountGuest();
    
}

function guestAdd3(){
    countGuest += 3;
    showCountGuest();
    
}




// Dauer in Sekunden (10 Minuten)
let duration = 10 * 60;

// Element in dem der Countdown angezeigt wird
const countdownEl = document.getElementById("countdown");

// Funktion zum Formatieren der Zeit als MM:SS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Countdown starten =
function  timer() { setInterval(() => {
    countdownEl.textContent = formatTime(duration);

    if (duration <= 0) {
        clearInterval(timer);
        countdownEl.innerHTML = "<button onclick='reset()'>RESET</button>";
    }

    duration--;
}, 1000); // alle 1000 Millisekunden = 1 Sekunde
}

timer();

function reset() {
    countGuest= 0;
    countHome= 0;
    showCountGuest();
    showCountHome();
    location.reload();
}
