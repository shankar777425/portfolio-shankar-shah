const intro = document.getElementById("intro");

const progress = document.getElementById("progress");

const percentage = document.getElementById("percentage");

const statusText = document.getElementById("statusText");

const loaderText = document.getElementById("loaderText");

const terminalText = document.getElementById("terminalText");

const clock = document.getElementById("clock");


/* =================================
   DIGITAL CLOCK
================================= */

function updateClock() {

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");

    const minutes = String(now.getMinutes()).padStart(2, "0");

    const seconds = String(now.getSeconds()).padStart(2, "0");

    clock.textContent =
        `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);

updateClock();


/* =================================
   LOADING SYSTEM
================================= */

const stages = [

    {
        limit: 15,
        status: "INITIALIZING DIGITAL IDENTITY",
        loader: "BOOTING SYSTEM",
        terminal: "boot portfolio.system"
    },

    {
        limit: 35,
        status: "SCANNING PROFILE",
        loader: "SCANNING IDENTITY",
        terminal: "scan identity.shankar"
    },

    {
        limit: 55,
        status: "VERIFYING CREDENTIALS",
        loader: "VERIFYING DATA",
        terminal: "verify credentials..."
    },

    {
        limit: 75,
        status: "CONNECTING TO PORTFOLIO",
        loader: "ESTABLISHING CONNECTION",
        terminal: "connect portfolio.network"
    },

    {
        limit: 95,
        status: "LOADING DIGITAL EXPERIENCE",
        loader: "LOADING EXPERIENCE",
        terminal: "load interface.core"
    },

    {
        limit: 100,
        status: "SYSTEM READY",
        loader: "ACCESS GRANTED",
        terminal: "system.ready()"
    }

];


let value = 0;


const loading = setInterval(() => {

    value++;

    progress.style.width = value + "%";

    percentage.textContent =
        String(value).padStart(2, "0") + "%";


    const stage = stages.find(
        item => value <= item.limit
    );


    if (stage) {

        statusText.textContent = stage.status;

        loaderText.textContent = stage.loader;

        terminalText.textContent = stage.terminal;

    }


    if (value >= 100) {

        clearInterval(loading);

        setTimeout(() => {

            intro.style.transition =
                "opacity 1.5s ease, transform 1.5s ease";

            intro.style.opacity = "0";

            intro.style.transform =
                "scale(1.03)";


            setTimeout(() => {

                intro.style.display = "none";

                document.body.style.overflow =
                    "auto";

            }, 1500);

        }, 700);

    }

}, 45);