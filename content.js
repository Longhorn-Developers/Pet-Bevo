console.log("working"); // just checking if it works

// making image
const pet = document.createElement("img");

// size & position
pet.style.width = "100px";
pet.style.position = "fixed";
pet.style.left = "500px";
pet.style.top = "300px";
pet.style.zIndex = "9999";

// variables
let y = 300;
let x = 500;

let velY = 0;
let velX = 0;

const g = 1200;
let prevT = null;

//  dragging
let state = "falling";
let offsetX = 0;
let offsetY = 0;
let lastMoveT = 0;

// state machine (for idle & walk)
let stateStartT = 0;
let idleDuration = 0;
let walkDuration = 0;
let walkDir = 1;
const walkSpeed = 80;

//no default image dragging
pet.draggable = false;
pet.style.touchAction = "none";
pet.style.userSelect = "none";
pet.style.cursor = "grab";

//state change , time , prep
function changeState(newState)
{
    state = newState;
    stateStartT = performance.now();
    console.log("state:", state);

    if (newState == "idle")
    {
        velX = 0;
        velY = 0;
        idleDuration = 1500 + Math.random() * 2500; // abt 1-4 sec
    }

    else if (newState == "walk")
    {
        walkDir = Math.random() < 0.5 ? -1 : 1; // random dir
        walkDuration = 2000 + Math.random() * 3000; // 2-5sec

    }
}

// right, floor location
function getBounds()
{
    const rect = pet.getBoundingClientRect();
    return {
        floorY: Math.max(0, window.innerHeight - rect.height),
        rightX: Math.max(0, window.innerWidth - rect.width)
    };
}

// x, y in real image pos
function applyPosition()
{
    pet.style.left = x + "px";
    pet.style.top = y + "px";
}

function updateFalling(dt)
{
    const { floorY, rightX } = getBounds();

    // gravitational acceleration
    velY += g * dt;
    // apply vel
    x += velX * dt;
    y += velY * dt;

    // left and right walls
    if (x < 0) {
        x = 0;
        velX = 0;
    }
    else if (x > rightX) {
        x = rightX;
        velX = 0;
    }
    // ceiling
    if (y < 0) {
        y = 0;
        velY = Math.max(0, velY);
    }
    // floor → idle
    if (y >= floorY) {
        y = floorY;
        changeState("idle");
    }

    applyPosition();
}

function updateIdle(currentT)
{
    const { floorY } = getBounds();

    // fall again
    if (y < floorY) {
        changeState("falling");
        return;
    }
    y = floorY;

    // start walking after time
    if (currentT - stateStartT > idleDuration) {
        changeState("walk");
    }

    applyPosition();
}

function updateWalk(dt, currentT)
{
    const { floorY, rightX } = getBounds();

    if (y < floorY) {
        changeState("falling");
        return;
    }
    y = floorY;

    // walk
    x += walkDir * walkSpeed * dt;

    // change dir touching wall
    if (x < 0) {
        x = 0;
        walkDir = 1;
    }
    else if (x > rightX) {
        x = rightX;
        walkDir = -1;
    }

    // flip image in the direction walking
    pet.style.transform = walkDir < 0 ? "scaleX(1)" : "scaleX(-1)";

    // rest after time up
    if (currentT - stateStartT > walkDuration) {
        changeState("idle");
    }

    applyPosition();
}


//falling
function fall(currentT)
{
    if (prevT == null)
    {
        prevT = currentT;
    }

    //time & floor
    const dt = Math.min((currentT - prevT) / 1000, 0.05); // so that when the users return, bevo doesn't teleport
    prevT = currentT;

    switch (state)
    {
        case "falling":
            updateFalling(dt);
            break;
        case "idle":
            updateIdle(currentT);
            break;
        case "walk":
            updateWalk(dt, currentT);
            break;
        case "dragged":
            break;
    }
    // run again on next animation frame
    requestAnimationFrame(fall);
}

// grabbing the pet
pet.addEventListener("pointerdown", function(event)
{
    if (event.button !== 0 || state == "dragged") return;

    event.preventDefault();
    state = "dragged";

    // remember where inside the image the user grabbed
    offsetX = event.clientX - x;
    offsetY = event.clientY - y;

    velX = 0;
    velY = 0;
    lastMoveT = event.timeStamp;

    pet.setPointerCapture(event.pointerId);
    pet.style.cursor = "grabbing";
});

// move the pet and measure its speed
pet.addEventListener("pointermove", function(event)
{
    if (state !== "dragged") return;

    const nextX = event.clientX - offsetX;
    const nextY = event.clientY - offsetY;

    const dt = Math.max((event.timeStamp - lastMoveT) / 1000, 0.001);

    velX = (nextX - x) / dt;
    velY = (nextY - y) / dt;

    x = nextX;
    y = nextY;
    lastMoveT = event.timeStamp;

    pet.style.left = x + "px";
    pet.style.top = y + "px";
});

// Release the pet
pet.addEventListener("pointerup", function(event)
{
    if (state !== "dragged") return;

    // If the user paused before releasing, drop without throwing
    if (event.timeStamp - lastMoveT > 100)
    {
        velX = 0;
        velY = 0;
    }

    state = "falling";
    pet.style.cursor = "grab";
});

// stop dragging if pointer capture is unexpectedly lost
pet.addEventListener("lostpointercapture", function()
{
    if (state !== "dragged") return;

    state = "falling";
    velX = 0;
    velY = 0;
    pet.style.cursor = "grab";
});

// falling after image loads
pet.onload = function()
{
    requestAnimationFrame(fall);
};

// load image and add to the webpage
pet.src = chrome.runtime.getURL("bevo.png");
document.body.appendChild(pet);