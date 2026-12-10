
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
const backgroundMusic = document.getElementById("backgroundMusic");
const musicWidget = document.getElementById("musicWidget");
const musicControlButton = document.getElementById("musicControlButton");
const musicStatus = document.getElementById("musicStatus");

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

    const isSmallScreen = window.matchMedia("(max-width: 520px)").matches;
    const petalLimit = isSmallScreen ? 2 : 4;

    if (heartsContainer.querySelectorAll(".petal").length >= petalLimit) return;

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

function createButterfly() {
    if (!heartsContainer || motionPreference.matches) return;

    const isSmallScreen = window.matchMedia("(max-width: 520px)").matches;
    const butterflyLimit = isSmallScreen ? 1 : 2;

    if (heartsContainer.querySelectorAll(".butterfly").length >= butterflyLimit) return;

    const butterfly = document.createElement("span");
    const artwork = document.createElement("img");
    const flightDistance = (isSmallScreen ? 90 : 130) + Math.random() * (isSmallScreen ? 45 : 100);
    const flightDirection = Math.random() < 0.5 ? -1 : 1;
    const flightX = flightDistance * flightDirection;

    butterfly.classList.add("butterfly");
    butterfly.setAttribute("aria-hidden", "true");
    butterfly.style.left = (3 + Math.random() * 94) + "%";
    butterfly.style.top = (12 + Math.random() * 74) + "vh";
    butterfly.style.width = (isSmallScreen ? 25 : 30) + Math.random() * (isSmallScreen ? 5 : 10) + "px";
    butterfly.style.setProperty("--flight-1", `${flightX * 0.22}px`);
    butterfly.style.setProperty("--flight-2", `${flightX * 0.5}px`);
    butterfly.style.setProperty("--flight-3", `${flightX * 0.78}px`);
    butterfly.style.setProperty("--flight-4", `${flightX}px`);
    butterfly.style.setProperty("--flight-duration", (16 + Math.random() * 7) + "s");

    artwork.classList.add("butterfly-art");
    artwork.src = "assets/illustrations/butterfly.svg";
    artwork.alt = "";
    butterfly.appendChild(artwork);
    butterfly.addEventListener("animationend", event => {
        if (event.target === butterfly) butterfly.remove();
    }, { once: true });

    heartsContainer.appendChild(butterfly);
}

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let ambientEffectTimers = [];

function syncAmbientEffects() {
    ambientEffectTimers.forEach(timer => clearInterval(timer));
    ambientEffectTimers = [];

    if (motionPreference.matches || !heartsContainer) {
        heartsContainer?.querySelectorAll(".heart, .petal, .butterfly").forEach(item => item.remove());
        return;
    }

    const isSmallScreen = window.matchMedia("(max-width: 520px)").matches;

    ambientEffectTimers.push(
        setInterval(createHeart, isSmallScreen ? 2800 : 1900),
        setInterval(createPetal, isSmallScreen ? 6000 : 4200),
        setInterval(createButterfly, isSmallScreen ? 11000 : 8000)
    );
}

syncAmbientEffects();
motionPreference.addEventListener("change", syncAmbientEffects);


// ========================================
// 3A. INTERACTIVE ROMANTIC ILLUSTRATIONS
// ========================================

function createIllustrationBurst(illustration, effect) {
    if (motionPreference.matches) return;

    const target = illustration.parentElement;
    if (!target) return;

    target.classList.add("illustration-interaction-target");

    const illustrationRect = illustration.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const originX = illustrationRect.left - targetRect.left + illustrationRect.width / 2;
    const originY = illustrationRect.top - targetRect.top + illustrationRect.height / 2;
    const directions = effect === "heart"
        ? [[-24, -19], [0, -28], [24, -18], [-21, 14], [22, 15]]
        : [[-18, -16], [18, -20], [-20, 12], [21, 13]];
    const remainingParticles = 18 - document.querySelectorAll(".illustration-particle").length;

    if (remainingParticles <= 0) return;

    directions.slice(0, remainingParticles).forEach(([x, y]) => {
        const particle = effect === "heart"
            ? document.createElement("img")
            : document.createElement("span");

        particle.classList.add(
            "illustration-particle",
            effect === "heart" ? "illustration-particle-heart" : "illustration-particle-sparkle"
        );

        if (effect === "heart") {
            particle.src = "assets/illustrations/glass-heart.svg";
            particle.alt = "";
        } else {
            particle.textContent = "✧";
        }

        particle.setAttribute("aria-hidden", "true");
        particle.style.left = `${originX}px`;
        particle.style.top = `${originY}px`;
        particle.style.setProperty("--particle-x", `${x}px`);
        particle.style.setProperty("--particle-y", `${y}px`);
        particle.style.setProperty("--particle-rotate", `${x > 0 ? 24 : -24}deg`);
        particle.addEventListener("animationend", () => particle.remove(), { once: true });
        target.appendChild(particle);
    });
}

function setupInteractiveIllustrations() {
    const illustrationTypes = [
        [".heart-illustration", "Heart illustration"],
        [".teddy-illustration", "Teddy bear illustration"],
        [".flower-illustration", "Flower illustration"],
        [".envelope-illustration", "Love letter envelope illustration"]
    ];

    illustrationTypes.forEach(([selector, label]) => {
        document.querySelectorAll(selector).forEach(illustration => {
            illustration.classList.add("interactive-illustration");
            illustration.removeAttribute("aria-hidden");
            illustration.setAttribute("role", "button");
            illustration.setAttribute("tabindex", "0");
            illustration.setAttribute("aria-label", label);

            const playReaction = () => {
                illustration.classList.remove("is-reacting");
                void illustration.offsetWidth;
                illustration.classList.add("is-reacting");

                if (illustration.classList.contains("heart-illustration")) {
                    createIllustrationBurst(illustration, "heart");
                } else if (
                    illustration.classList.contains("envelope-illustration") ||
                    illustration.classList.contains("flower-illustration") ||
                    illustration.classList.contains("teddy-illustration")
                ) {
                    createIllustrationBurst(illustration, "sparkle");
                }
            };

            illustration.addEventListener("click", playReaction);
            illustration.addEventListener("keydown", event => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                playReaction();
            });

            illustration.addEventListener("animationend", event => {
                if (event.target === illustration) {
                    illustration.classList.remove("is-reacting");
                }
            });
        });
    });
}

setupInteractiveIllustrations();


// ========================================
// 3B. ONE-TIME SCROLL REVEALS
// ========================================

let scrollRevealObserver = null;

function observeScrollRevealElements(elements, revealClass = "scroll-reveal") {
    Array.from(elements).forEach(element => {
        element.classList.add(revealClass);

        if (motionPreference.matches || typeof IntersectionObserver === "undefined") {
            element.classList.add("is-revealed");
            return;
        }

        if (!scrollRevealObserver) {
            scrollRevealObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-revealed");
                    scrollRevealObserver.unobserve(entry.target);
                });
            }, {
                threshold: 0.12,
                rootMargin: "0px 0px -24px 0px"
            });
        }

        if (!element.classList.contains("is-revealed")) {
            scrollRevealObserver.observe(element);
        }
    });
}

function setupScrollReveals() {
    observeScrollRevealElements(
        document.querySelectorAll(".top-decoration, .photo-placeholder, .final-transition")
    );
}

setupScrollReveals();

motionPreference.addEventListener("change", () => {
    if (!motionPreference.matches) return;

    scrollRevealObserver?.disconnect();
    document.querySelectorAll(".scroll-reveal, .game-card-reveal").forEach(element => {
        element.classList.add("is-revealed");
    });
});


// ========================================
// 3C. BACKGROUND MUSIC
// ========================================

const MUSIC_DEFAULT_VOLUME = 0.35;
let musicFadeFrame = null;
let musicFadeToken = 0;
let musicVolumePrepared = false;
let musicAudioContext = null;
let musicGainNode = null;

function prepareMusicVolumeOutput() {
    if (!backgroundMusic || musicVolumePrepared) return;
    musicVolumePrepared = true;

    const originalVolume = backgroundMusic.volume;
    try {
        backgroundMusic.volume = MUSIC_DEFAULT_VOLUME;
        if (Math.abs(backgroundMusic.volume - MUSIC_DEFAULT_VOLUME) < 0.01) {
            backgroundMusic.volume = MUSIC_DEFAULT_VOLUME;
            return;
        }
        backgroundMusic.volume = originalVolume;
    } catch (error) {
        backgroundMusic.volume = originalVolume;
    }

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
        backgroundMusic.volume = MUSIC_DEFAULT_VOLUME;
        return;
    }

    try {
        musicAudioContext = new AudioContextConstructor();
        const musicSource = musicAudioContext.createMediaElementSource(backgroundMusic);
        musicGainNode = musicAudioContext.createGain();
        musicGainNode.gain.value = 0;
        musicSource.connect(musicGainNode);
        musicGainNode.connect(musicAudioContext.destination);
        backgroundMusic.volume = 1;
    } catch (error) {
        musicAudioContext = null;
        musicGainNode = null;
        backgroundMusic.volume = MUSIC_DEFAULT_VOLUME;
    }
}

function getMusicVolume() {
    return musicGainNode ? musicGainNode.gain.value : backgroundMusic.volume;
}

function setMusicVolume(volume) {
    if (musicGainNode && musicAudioContext) {
        musicGainNode.gain.value = volume;
    } else if (backgroundMusic) {
        backgroundMusic.volume = volume;
    }
}

function cancelMusicFade() {
    musicFadeToken++;
    if (musicFadeFrame !== null) {
        cancelAnimationFrame(musicFadeFrame);
        musicFadeFrame = null;
    }
}

function fadeMusicVolume(targetVolume, duration, onComplete) {
    cancelMusicFade();

    const fadeToken = musicFadeToken;
    const initialVolume = getMusicVolume();
    const fadeStartedAt = performance.now();

    function updateVolume(now) {
        if (fadeToken !== musicFadeToken) return;

        const progress = Math.min((now - fadeStartedAt) / duration, 1);
        const easedProgress = progress * progress * (3 - 2 * progress);
        const volume = initialVolume + (targetVolume - initialVolume) * easedProgress;
        setMusicVolume(volume);

        if (progress < 1) {
            musicFadeFrame = requestAnimationFrame(updateVolume);
        } else {
            musicFadeFrame = null;
            onComplete?.();
        }
    }

    musicFadeFrame = requestAnimationFrame(updateVolume);
}

function setMusicControlState(isPlaying) {
    if (!musicControlButton) return;

    musicControlButton.classList.toggle("is-playing", isPlaying);
    musicControlButton.classList.toggle("is-paused", !isPlaying);
    musicControlButton.setAttribute("aria-pressed", String(isPlaying));
    musicControlButton.setAttribute(
        "aria-label",
        isPlaying ? "Pause background music" : "Play background music"
    );
    musicControlButton.title = isPlaying ? "Pause background music" : "Play background music";
}

function clearMusicError() {
    musicWidget?.classList.remove("has-error");
    if (musicStatus) musicStatus.textContent = "";
}

function showMusicError(errorOrMessage) {
    cancelMusicFade();
    backgroundMusic?.pause();
    setMusicControlState(false);

    const message = typeof errorOrMessage === "string"
        ? errorOrMessage
        : "Music could not be played. Tap the music button to try again.";

    if (musicWidget) musicWidget.classList.add("has-error");
    if (musicStatus) musicStatus.textContent = message;
    musicControlButton?.setAttribute("aria-label", "Music unavailable. Tap to try again.");
    if (musicControlButton) musicControlButton.title = "Music unavailable. Tap to try again.";
}

function playBackgroundMusic(isAutoplayAttempt = false) {
    if (!backgroundMusic) return;

    clearMusicError();
    prepareMusicVolumeOutput();
    cancelMusicFade();

    if (backgroundMusic.paused) setMusicVolume(0);

    let playRequest;
    try {
        // Call play() directly so the browser can apply its autoplay policy.
        playRequest = backgroundMusic.play();
    } catch (error) {
        showMusicError(isAutoplayAttempt && error.name === "NotAllowedError"
            ? "Autoplay was blocked. Tap Start or the music button to begin."
            : undefined);
        return;
    }

    const contextRequest = musicAudioContext?.resume();
    Promise.all([Promise.resolve(playRequest), Promise.resolve(contextRequest)])
        .then(() => {
            if (backgroundMusic.paused) return;
            setMusicControlState(true);
            fadeMusicVolume(MUSIC_DEFAULT_VOLUME, 900);
        })
        .catch(error => {
            showMusicError(isAutoplayAttempt && error.name === "NotAllowedError"
                ? "Autoplay was blocked. Tap Start or the music button to begin."
                : undefined);
        });
}

function pauseBackgroundMusic() {
    if (!backgroundMusic || backgroundMusic.paused) return;

    fadeMusicVolume(0, 550, () => {
        backgroundMusic.pause();
        setMusicControlState(false);
    });
}

backgroundMusic?.addEventListener("error", showMusicError);
backgroundMusic?.addEventListener("pause", () => setMusicControlState(false));
musicControlButton?.addEventListener("click", () => {
    if (backgroundMusic?.paused) {
        playBackgroundMusic();
    } else {
        pauseBackgroundMusic();
    }
});

// Try autoplay on load. Browsers that require a gesture show a tap-to-start fallback.
playBackgroundMusic(true);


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

    playBackgroundMusic();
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
        question: "Paano tayo nagkachat dati?",
        options: [
            "Ikaw ang unang nag-add sa akin at doon nagsimula ang pagkakakilala natin.",
            "Ako ang unang nag-add sayo at nag-message.",
            "Pinakilala ka sakin ng isang kaibigan.",
            "Nagkakilala tayo sa personal."
        ],
        answer: 1
    },

    {
        question: "Ano ang una kong impresyon sa'yo noong una tayong nagkita nang personal?",
        options: [
            "Mahiyain, tahimik, at seryoso sa buhay.",
            "Maganda sobra, mature, at independent.",
            "Masayahin, makulit, at palabiro.",
            "Simple, tahimik, at mysterious."
        ],
        answer: 1
    },

    {
        question: "Saan ang pinakaunang memorable date natin na hinding-hindi ko malilimutan?",
        options: [
            "Sa Perya.",
            "Sa Mcdo.",
            "Sa Skydeck.",
            "Sa Staycation."
        ],
        answer: 2
    },

    {
        question: "Ano ang isa sa mga bagay na pinaka-enjoy nating gawin kapag magkasama tayo?",
        options: [
            "Manood ng T.V.",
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
            "Sa Diversion Road.",
            "Sa Donut Park.",
            "Sa 7/11."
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
            "Tama! Ang galing mo naman hon!";

    } else {

        quizFeedback.textContent =
            "Mali, pero okay lang. Ang mahalaga, special pa rin satin yung memories na yon hihi ♡";

    }

    nextQuestionButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Result ♡"
            : "Next Question ♡";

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
        `Nakuha mo ang ${score} sa ${quizQuestions.length} na tanong!`;

    if (score === 5) {

        finalMessage.textContent =
            "Perfect score! yieeeeee!!! mahal na mahal kita!";

    } else if (score >= 3) {

        finalMessage.textContent =
            "Ang galing mo hon! marami pa tayong memories na bubuoin. ♡";

    } else {

        finalMessage.textContent =
            "It's okay kahit hindi perfect hon, i love youuuuu ♡";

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
        message: "kung may pinakamagandang nangyari sa buhay ko, ikaw yon. ♡"
    },
    {
        symbol: "letter",
        illustration: "assets/illustrations/love-envelope.svg",
        message: "hindi kompleto ang araw ko kapag wala ang mga message mo. ♡"
    },
    {
        symbol: "teddy",
        illustration: "assets/illustrations/teddy-bear.svg",
        message: "gusto kong maging pahinga mo sa mga araw na pagod ka na. ♡"
    },
    {
        symbol: "flower",
        illustration: "assets/illustrations/pressed-flower.svg",
        message: "ahhh, yung smile mong walang kasing ganda. ♡"
    },
    {
        symbol: "puzzle",
        illustration: "assets/illustrations/puzzle-pieces.svg",
        message: "wala na akong mahihiling pa, maging healthy ka lang lagi at masaya. ♡"
    },
    {
        symbol: "bow",
        illustration: "assets/illustrations/satin-bow.svg",
        message: "hindi ako ang may birthday pero parang ako ang nakatanggap ng regalo, may ikaw ba naman sa buhay ko eh. ♡"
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

    observeScrollRevealElements(
        memoryGameGrid.querySelectorAll(".memory-card"),
        "game-card-reveal"
    );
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
            "at dahil nahanap mo lahat, may kiss ka sakin!";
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
