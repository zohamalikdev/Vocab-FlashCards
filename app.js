// Flashcard dataset array
const flashcards = [
    { word: "Resilience", meaning: "The capacity to recover quickly from difficulties; toughness." },
    { word: "Serendipity", meaning: "The occurrence of events by chance in a happy or beneficial way." },
    { word: "Ephemeral", meaning: "Lasting for a very short time; transient or fleeting." },
    { word: "Eloquent", meaning: "Fluent or persuasive in speaking or writing clearly." },
    { word: "Lucid", meaning: "Expressed clearly; easy to understand and completely transparent." }
];

let currentIndex = 0;

const cardElement = document.getElementById('flashcard');
const wordDisplay = document.getElementById('vocab-word');
const meaningDisplay = document.getElementById('vocab-meaning');
const counterDisplay = document.getElementById('card-counter');
const progressBar = document.getElementById('progress-bar');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function updateCard() {
    // Unflip the card first so the user doesn't see the answer early
    cardElement.classList.remove('flipped');
    
    // Tiny delay allows unflip rotation animation to finish before text swaps
    setTimeout(() => {
        const currentCard = flashcards[currentIndex];
        wordDisplay.innerText = currentCard.word;
        meaningDisplay.innerText = currentCard.meaning;
        
        // Update UI markers
        counterDisplay.innerText = `${currentIndex + 1} / ${flashcards.length}`;
        
        // Track progress calculation
        const progressPercent = ((currentIndex + 1) / flashcards.length) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }, 200);
}

// Click event to toggle the 3D rotation class
cardElement.addEventListener('click', () => {
    cardElement.classList.toggle('flipped');
});

// Navigation handlers
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % flashcards.length; // Loop back to start
    updateCard();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length; // Loop to end
    updateCard();
});

// Fire initial view state on screen load
updateCard();