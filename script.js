
// ========================================
// A LITTLE WORLD MADE FOR YOU
// COMPLETE MAIN JAVASCRIPT
// ========================================


// ========================================
// 1. GET HTML ELEMENTS
// ========================================

const heartsContainer = document.getElementById("heartsContainer");

const startButton = document.getElementById("startButton");
const welcomeSection = document.getElementById("welcomeSection");

const loveStorySection = document.getElementById("loveStory");
const nextChapterButton = document.getElementById("nextChapterButton");

const reasonsSection = document.getElementById("reasonsSection");
const nextToQuizButton = document.getElementById("nextToQuizButton");

const quizSection = document.getElementById("quizSection");
const questionProgress = document.getElementById("questionProgress");
const questionText = document.getElementById("questionText");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");

const nextQuestionButton = document.getElementById("nextQuestionButton");
const quizResult = document.getElementById("quizResult");
const finalScore = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");

const quizProgress = document.querySelector("#quizSection .quiz-progress");
const quizCard = document.querySelector("#quizSection .quiz-card");

const nextToLetterButton = document.getElementById("nextToLetterButton");
const letterSection = document.getElementById("letterSection");


// ========================================
// 2. CHECK REQUIRED ELEMENTS
// ========================================

const requiredElements = [
    heartsContainer,
    startButton,
    welcomeSection,
    loveStorySection,
    nextChapterButton,
    reasonsSection,
    nextToQuizButton,
    quizSection,
    questionProgress,
    questionText,
    quizOptions,
    quizFeedback,
    nextQuestionButton,
    quizResult,
    finalScore,
    finalMessage,
    quizProgress,
    quizCard,
    nextToLetterButton,
    letterSection
];

if (requiredElements.some(element => !element)) {
    console.error(
        "May HTML element na hindi makita. Pakisuri ang IDs sa index.html."
    );
}


// ========================================
// 3. FLOATING HEARTS
// ========================================

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("img");

    heart.classList.add("heart");
    heart.src = "assets/illustrations/glass-heart.svg";
    heart.alt = "";
    heart.setAttribute("aria-hidden", "true");

    heart.style.left = Math.random() * 100 + "%";
    heart.style.width = (16 + Math.random() * 14) + "px";
    heart.style.height = heart.style.width;
    heart.style.setProperty("--float-duration", (11 + Math.random() * 7) + "s");

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 19000);
}

function createPetal() {

    if (!heartsContainer) return;

    const petal = document.createElement("span");

    petal.classList.add("petal");
    petal.setAttribute("aria-hidden", "true");
    petal.style.left = Math.random() * 100 + "%";
    petal.style.setProperty("--petal-width", (8 + Math.random() * 6) + "px");
    petal.style.setProperty("--petal-height", (13 + Math.random() * 9) + "px");
    petal.style.setProperty("--petal-drift", (Math.random() * 120 - 60) + "px");
    petal.style.setProperty("--petal-spin", (Math.random() * 420 - 210) + "deg");
    petal.style.setProperty("--petal-duration", (11 + Math.random() * 7) + "s");

    heartsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 19000);
}

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let ambientEffectTimers = [];

function syncAmbientEffects() {
    ambientEffectTimers.forEach(timer => clearInterval(timer));
    ambientEffectTimers = [];

    if (motionPreference.matches || !heartsContainer) {
        heartsContainer?.querySelectorAll(".heart, .petal").forEach(item => item.remove());
        return;
    }

    const isSmallScreen = window.matchMedia("(max-width: 520px)").matches;

    ambientEffectTimers.push(
        setInterval(createHeart, isSmallScreen ? 2800 : 1900),
        setInterval(createPetal, isSmallScreen ? 4600 : 3200)
    );
}

syncAmbientEffects();
motionPreference.addEventListener("change", syncAmbientEffects);


// ========================================
// 4. NAVIGATION HELPER
// ========================================



function showSection(sectionToShow, sectionToHide) {

    if (!sectionToShow || !sectionToHide) {
        console.error("Hindi makita ang section na lilipatan.");
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        sectionToHide.classList.add("hidden");
        sectionToHide.classList.remove("chapter-enter", "chapter-exit");
        sectionToShow.classList.remove("chapter-enter", "chapter-exit");
        sectionToShow.classList.remove("hidden");
    } else {
        // Hintayin munang matapos ang fade-out bago ipakita ang susunod na page.
        const finishTransition = (event) => {
            if (event.target !== sectionToHide) return;

            sectionToHide.removeEventListener("animationend", finishTransition);
            sectionToHide.classList.add("hidden");
            sectionToHide.classList.remove("chapter-exit");

            sectionToShow.classList.remove("hidden");
            void sectionToShow.offsetWidth;
            sectionToShow.classList.add("chapter-enter");
        };

        sectionToHide.addEventListener("animationend", finishTransition);

        // Simulan ang fade-out ng kasalukuyang page.
        sectionToHide.classList.remove("chapter-enter");
        sectionToHide.classList.add("chapter-exit");
    }

    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
    });
}




// ========================================
// 5. WELCOME TO LOVE STORY
// ========================================

startButton.addEventListener("click", function () {

    showSection(loveStorySection, welcomeSection);

});


// ========================================
// 6. LOVE STORY TO REASONS
// ========================================

nextChapterButton.addEventListener("click", function () {

    showSection(reasonsSection, loveStorySection);

});


// ========================================
// 7. QUIZ QUESTIONS
// ========================================

const quizQuestions = [

    {
        question: "Paano nagsimula ang pagkakakilala natin sa Facebook?",
        options: [
            "Siya ang unang nag-add sa akin at doon nagsimula ang pagkakakilala namin.",
            "Ako ang unang nag-add at nag-message sa kanya.",
            "Ipinakilala kami ng aming mga kaibigan.",
            "Nagkakilala kami sa personal."
        ],
        answer: 1
    },

    {
        question: "Ano ang una kong impresyon sa'yo noong una tayong nagkita nang personal?",
        options: [
            "Mahiyain, tahimik, at seryosa.",
            "Maganda, sobra, mature, at independent.",
            "Masayahin, makulit, at palabiro.",
            "Simple, tahimik, at mysterious."
        ],
        answer: 1
    },

    {
        question: "Saan ang pinakaunang memorable date natin na hinding-hindi ko malilimutan?",
        options: [
            "Sa mall.",
            "Sa restaurant.",
            "Sa Skydeck habang nagkakape.",
            "Sa park."
        ],
        answer: 2
    },

    {
        question: "Ano ang isa sa mga bagay na pinaka-enjoy nating gawin kapag magkasama tayo?",
        options: [
            "Manood ng sine.",
            "Maglaro ng online games.",
            "Mag-shopping.",
            "Kumain at magpakabusog."
        ],
        answer: 3
    },

    {
        question: "Saang lugar ko sinabi sa'yo na gusto kitang ligawan?",
        options: [
            "Sa Skydeck.",
            "Sa Diversion Road, Lucena City.",
            "Sa isang coffee shop.",
            "Sa bahay ninyo."
        ],
        answer: 1
    }

];


// ========================================
// 8. QUIZ VARIABLES
// ========================================

let currentQuestion = 0;
let score = 0;
let answerSelected = false;


// ========================================
// 9. OPEN QUIZ
// ========================================

nextToQuizButton.addEventListener("click", function () {

    showSection(quizSection, reasonsSection);

    currentQuestion = 0;
    score = 0;

    quizResult.classList.add("hidden");
    quizProgress.classList.remove("hidden");
    quizCard.classList.remove("hidden");

    showQuestion();

});


// ========================================
// 10. DISPLAY QUESTION
// ========================================

function showQuestion() {

    answerSelected = false;

    const question = quizQuestions[currentQuestion];

    questionProgress.textContent =
        `TANONG ${currentQuestion + 1} NG ${quizQuestions.length}`;

    questionText.textContent = question.question;

    quizOptions.innerHTML = "";

    quizFeedback.textContent = "";

    nextQuestionButton.classList.add("hidden");

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        quizOptions.appendChild(button);

    });

}


// ========================================
// 11. CHECK ANSWER
// ========================================

function checkAnswer(selectedIndex) {

    if (answerSelected) return;

    answerSelected = true;

    const question = quizQuestions[currentQuestion];

    const buttons =
        quizOptions.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            index !== question.answer
        ) {
            button.classList.add("wrong");
        }

    });

    if (selectedIndex === question.answer) {

        score++;

        quizFeedback.textContent =
            "Tama! Ang galing mo, naaalala mo ang alaala natin! ❦";

    } else {

        quizFeedback.textContent =
            "Hindi iyon ang tamang sagot, pero okay lang. Ang mahalaga, espesyal pa rin ang alaalang iyon sa atin. ♡";

    }

    nextQuestionButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Tingnan ang Resulta ♡"
            : "Susunod na Tanong ♡";

    nextQuestionButton.classList.remove("hidden");

}


// ========================================
// 12. NEXT QUESTION
// ========================================

nextQuestionButton.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        showQuestion();

    } else {

        showQuizResult();

    }

});


// ========================================
// 13. FINAL QUIZ RESULT
// ========================================

function showQuizResult() {

    quizProgress.classList.add("hidden");

    quizCard.classList.add("hidden");

    nextQuestionButton.classList.add("hidden");

    quizResult.classList.remove("hidden");

    finalScore.textContent =
        `Nakuha mo ang ${score} sa ${quizQuestions.length} na tanong! ❦`;

    if (score === 5) {

        finalMessage.textContent =
            "Perfect score! Talagang kabisado mo ang mga alaala natin. Mahal na mahal kita! ❦";

    } else if (score >= 3) {

        finalMessage.textContent =
            "Ang galing mo! Marami kang naaalalang espesyal na sandali natin. Marami pa tayong alaalang bubuuin. ♡";

    } else {

        finalMessage.textContent =
            "Hindi man lahat ay naalala mo, walang quiz na makakasukat sa halaga mo sa akin. Gumawa pa tayo ng maraming alaala! ♡";

    }

}


// ========================================
// 14. QUIZ RESULT TO LOVE LETTER
// ========================================


nextToLetterButton.addEventListener("click", function () {

    showSection(letterSection, quizSection);

});


// LOVE LETTER TO MEMORY GAME TRANSITION

const startMemoryGameButton =
    document.getElementById("startMemoryGameButton");

const memoryGameSection =
    document.getElementById("memoryGameSection");

startMemoryGameButton.addEventListener("click", function () {

    showSection(memoryGameSection, letterSection);

});


// ========================================
// 15. MEMORY GAME - FIND THE MATCHING HEARTS
// ========================================

const memoryGameGrid = document.getElementById("memoryGameGrid");
const matchedPairsDisplay = document.getElementById("matchedPairs");
const gameInstructions = document.getElementById("gameInstructions");
const pairMessage = document.getElementById("pairMessage");
const pairMessageText = document.getElementById("pairMessageText");
const gameComplete = document.getElementById("gameComplete");

// Six pairs with their own sweet messages
const memoryCards = [
    {
        symbol: "heart",
        illustration: "assets/illustrations/glass-heart.svg",
        message: "Ikaw ang isa sa pinakamagandang nangyari sa buhay ko. ♡"
    },
    {
        symbol: "letter",
        illustration: "assets/illustrations/love-envelope.svg",
        message: "Bawat mensaheng natatanggap ko mula sa'yo ay nagpapasaya sa akin. ♡"
    },
    {
        symbol: "teddy",
        illustration: "assets/illustrations/teddy-bear.svg",
        message: "Gusto kong maging pahinga mo sa mga araw na pagod ka na. ♡"
    },
    {
        symbol: "flower",
        illustration: "assets/illustrations/pressed-flower.svg",
        message: "Kasing-ganda ng bulaklak ang ngiti mo sa paningin ko. ♡"
    },
    {
        symbol: "puzzle",
        illustration: "assets/illustrations/puzzle-pieces.svg",
        message: "Ikaw ang paborito kong bituin sa mundong ito. ♡"
    },
    {
        symbol: "bow",
        illustration: "assets/illustrations/satin-bow.svg",
        message: "Ikaw ang pinakamagandang regalo na dumating sa buhay ko. ♡"
    }
];

let matchedPairs = 0;
let selectedCards = [];
let gameLocked = false;
let matchedSymbols = [];


// Shuffle cards randomly
function shuffleMemoryCards(cards) {
    const shuffled = [...cards];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[i]];
    }

    return shuffled;
}


// Create the 12 cards
function createMemoryGame() {
    if (!memoryGameGrid) {
        console.error("Hindi makita ang memoryGameGrid sa HTML.");
        return;
    }

    memoryGameGrid.innerHTML = "";

    matchedPairs = 0;
    selectedCards = [];
    gameLocked = false;
    matchedSymbols = [];

    if (matchedPairsDisplay) {
        matchedPairsDisplay.textContent =
            "Nakahanap na: 0 sa 6 na pares ♡";
    }

    if (gameInstructions) {
        gameInstructions.textContent =
            "Pumili ng dalawang card at hanapin ang magkapareha! ♡";
    }

    if (pairMessage) {
        pairMessage.classList.add("hidden");
    }

    if (gameComplete) {
        gameComplete.classList.add("hidden");
    }

    // Duplicate each symbol to create six pairs
    const cardDeck = memoryCards.flatMap(card => [
        { ...card },
        { ...card }
    ]);

    const shuffledCards = shuffleMemoryCards(cardDeck);

    shuffledCards.forEach((card, index) => {
        const button = document.createElement("button");

        button.className = "memory-card";
        button.type = "button";
        button.dataset.symbol = card.symbol;
        button.dataset.index = index;

        button.innerHTML = `
            <span class="memory-card-front"><svg class="memory-card-front-icon" aria-hidden="true"><use href="assets/illustrations/interface-icons.svg#heart"></use></svg></span>
            <span class="memory-card-back"><img class="memory-card-art" src="${card.illustration}" alt=""></span>
        `;

        button.addEventListener("click", function () {
            flipMemoryCard(button, card);
        });

        memoryGameGrid.appendChild(button);
    });
}


// Flip selected card
function flipMemoryCard(button, card) {
    if (gameLocked) return;
    if (button.classList.contains("flipped")) return;
    if (button.classList.contains("matched")) return;

    button.classList.add("flipped");
    selectedCards.push({
        button: button,
        card: card
    });

    if (selectedCards.length === 2) {
        checkMemoryMatch();
    }
}


// Check if two cards match
function checkMemoryMatch() {
    const [first, second] = selectedCards;

    if (first.card.symbol === second.card.symbol) {
        first.button.classList.add("matched");
        second.button.classList.add("matched");

        matchedPairs++;

        matchedSymbols.push(first.card.symbol);

        if (matchedPairsDisplay) {
            matchedPairsDisplay.textContent =
                `Nakahanap na: ${matchedPairs} sa 6 na pares ♡`;
        }

        const matchedCard = memoryCards.find(
            item => item.symbol === first.card.symbol
        );

        if (pairMessage && pairMessageText && matchedCard) {
            pairMessageText.textContent = matchedCard.message;
            pairMessage.classList.remove("hidden");
        }

        selectedCards = [];

        if (matchedPairs === 6) {
            finishMemoryGame();
        }

    } else {
        gameLocked = true;

        if (pairMessage) {
            pairMessage.classList.add("hidden");
        }

        setTimeout(() => {
            first.button.classList.remove("flipped");
            second.button.classList.remove("flipped");

            selectedCards = [];
            gameLocked = false;
        }, 900);
    }
}


// All six pairs found
function finishMemoryGame() {
    if (gameInstructions) {
        gameInstructions.textContent =
            "Nahanap mo na ang lahat ng pares! Ang galing mo, love! ❦";
    }

    if (gameComplete) {
        gameComplete.classList.remove("hidden");
    }
}


// Start the game when entering Chapter 05
if (startMemoryGameButton) {
    startMemoryGameButton.addEventListener("click", function () {
        createMemoryGame();
    });
}


// ========================================
// 16. ANIMATED GIFT BOX REVEAL
// ========================================

const giftBoxButton = document.getElementById("giftBoxButton");
const giftReveal = document.getElementById("giftReveal");

if (giftBoxButton && giftReveal) {
    giftBoxButton.addEventListener("click", function () {

        // Prevent repeated clicks
        giftBoxButton.disabled = true;

        // Play opening animation
        giftBoxButton.classList.add("gift-opened");

        // Reveal the special message after animation
        setTimeout(() => {
            giftReveal.classList.remove("hidden");
            giftReveal.classList.add("gift-reveal-show");

            giftBoxButton.classList.add("hidden");

            giftBoxButton.disabled = false;

        }, 800);

    });
}
