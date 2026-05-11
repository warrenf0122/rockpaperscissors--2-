const userStatus = document.getElementById("userStatus");
const computerStatus = document.getElementById("computerStatus");
const buttonContainer = document.getElementById("buttonContainer");
const selectionButton = document.getElementById("select");
const shootButton = document.getElementById("shoot");
const userResult = document.getElementById("userResult")
const textResult = document.getElementById("textResult")
const computerResult = document.getElementById("computerResult")
const userScoreText = document.getElementById("userScore")
const cpuScoreText = document.getElementById("computerScore")

selectionButton.disabled = true;
shootButton.disabled = true;
winner = ""

let userChoice = 0;
let computerChoice = 0;
let computerSelected = false;
let userSelected = false;
let roundFinished = false;

let userScore = 0;
let computerScore = 0;
let gamesPlayed = 0;

const itemArray = ["rock", "paper", "scissors", "X", "Y"];

const img1 = document.createElement("img")
const img2 = document.createElement("img")
userResult.appendChild(img1)
computerResult.appendChild(img2)
const sleep = ms => new Promise(r => setTimeout(r, ms))


// function for computer selected its option
async function computerSelecting() {

    computerStatus.innerHTML = "Awaiting computer selection..."
    computerSelected = false;

    await sleep(
        Math.floor(Math.random()*2000)
    )

    computerChoice = Math.floor(Math.random()*5);
    computerStatus.innerHTML = "Computer selected.";
    computerSelected = true;

    if (userSelected == true) {
        shootButton.disabled = false;
    }

}


// These are for the buttons that select the object the user wants to use
buttonContainer.addEventListener("click", (event) => {

    if (event.target.tagName === "BUTTON") {

        userChoice = event.target.dataset.value
        userStatus.innerHTML = `You currently have selected: ${itemArray[userChoice]}`;
        
        selectionButton.disabled = false;
        userSelected = "pending";

    }
});




// When the select button is pressed, its checked to make sure that both the user and computer have selected
selectionButton.addEventListener("click", () => {
    if (userSelected == "pending") {

        userSelected = true;
        userStatus.innerText = `You selected: ${itemArray[userChoice]}`;
        selectionButton.disabled = true;


        buttonContainer.childNodes.forEach(button => {
            button.disabled = true;
        })


        if (computerSelected == true) {
            shootButton.disabled = false;
        }

    }
});

// 0 = rock, 1 = paper, 2 = scissors, 3 = X, 4 = Y
function getWinner() {
    if (
        // all the computer winning cases
        (userChoice == 0 && (computerChoice == 1 || computerChoice == 3)) ||
        (userChoice == 1 && (computerChoice == 2 || computerChoice == 4)) ||
        (userChoice == 2 && (computerChoice == 0 || computerChoice == 3)) ||
        (userChoice == 3 && (computerChoice == 1 || computerChoice == 4)) ||
        (userChoice == 4 && (computerChoice == 0 || computerChoice == 2))

    ) {
        return "computer";
    } else if (
            // all the computer losing cases
        (computerChoice == 0 && (userChoice == 1 || userChoice == 3)) ||
        (computerChoice == 1 && (userChoice == 2 || userChoice == 4)) ||
        (computerChoice == 2 && (userChoice == 0 || userChoice == 3)) ||
        (computerChoice == 3 && (userChoice == 1 || userChoice == 4)) ||
        (computerChoice == 4 && (userChoice == 0 || userChoice == 2))

    ) {
        return "user";
    } else if (userChoice == computerChoice) {
        return "draw";
    }
}


function flashImages(imageSrc) {
    [img1, img2].forEach(img => {

        img.style.transition = "none";
        img.style.opacity = 0;
        img.src = ""

        // waits a frame to change the image
        requestAnimationFrame(() => {
            img.src = imageSrc;

            // waits another frame to make it visible
            requestAnimationFrame(() => {

                img.style.opacity = 1;
        
                setTimeout(() => {
                    img.style.transition = "300ms ease-out opacity";
                    img.style.opacity = 0;
                }, 100)

            })
        })



    });
}

function revealImages() {
    [userResult, computerResult].forEach(img => {

        img.style.transition = "none";
        img.style.opacity = 0;

            img.style.transition = "50ms linear opacity";
            img.style.opacity = 1;


    });
}

function flashScore(who) {

    let scoreText = "";
    let textColor = ""
    if (who == "user") {
        scoreText = userScoreText;
        textColor = "green";
    } else if (who == "computer") {
        scoreText = cpuScoreText;
        textColor = "red";
    }

    scoreText.style.transition = "none";
    scoreText.style.color = textColor;
    scoreText.style.fontSize = "30px";

    setTimeout(() => {
        scoreText.style.transition = "2s ease-out color, 2s ease-out font-size";
        scoreText.style.color = "black";
        scoreText.style.fontSize = "20px";
    }, 100)
}

shootButton.addEventListener("click", async () => {

    if (roundFinished == false) {
        shootButton.disabled = true;

        for (i=0; i<5; i++) {
            textResult.innerHTML = `${itemArray[i].toUpperCase()}!`;
            flashImages(`assets/${itemArray[i]}.jpg`);
            await sleep(500);

        }

        textResult.innerHTML = "Shoot!";

        [img1, img2].forEach(img => {
            img.style.transition = "none";
            img.style.opacity = 1;
        })
        img1.src = `assets/${itemArray[userChoice]}.jpg`;
        img2.src = `assets/${itemArray[computerChoice]}.jpg`;

        if (getWinner() == "user") {

            userScore++;
            userScoreText.innerHTML = `Wins: ${userScore}`;

            userResult.style.border = "6px solid green";
            computerResult.style.border = "6px solid red";

        } else if (getWinner() == "computer") {

            computerScore++;
            cpuScoreText.innerHTML = `Losses: ${computerScore}`;

            userResult.style.border = "6px solid red";
            computerResult.style.border = "6px solid green";
        } else {

            userResult.style.border = "6px solid yellow";
            computerResult.style.border = "6px solid yellow";
        }
        flashScore(getWinner())

        revealImages();

        shootButton.innerHTML = "Continue";
        shootButton.disabled = false;

        roundFinished = true;

    } else {

        roundFinished = false;
        reset()

    }

});


function reset() {

    buttonContainer.childNodes.forEach(button => {
        button.disabled = false;
    })

    userSelected = false;
    computerSelected = false;

    userStatus.innerHTML = "Awaiting user selection..."
    textResult.innerHTML = "waiting..."

    shootButton.innerHTML = "Shoot!";
    selectionButton.disabled = true;
    shootButton.disabled = true;


    [userResult, computerResult].forEach(i => {i.style.border = "1px solid rgb(188, 188, 188)"});
    [img1, img2].forEach(img => {img.style.opacity = 0});

    computerSelecting();

}
reset();
