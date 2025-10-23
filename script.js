// ... (Data kuis masih sama seperti sebelumnya) ...
const data = {
    animals: [
        { name: 'Cat', image: 'images/cat.png', options: ['Dog', 'Fish'] },
        { name: 'Dog', image: 'images/dog.png', options: ['Cat', 'Lion'] },
        { name: 'Lion', image: 'images/lion.png', options: ['Monkey', 'Bird'] },
        { name: 'Elephant', image: 'images/elephant.png', options: ['Dog', 'Monkey'] },
        { name: 'Monkey', image: 'images/monkey.png', options: ['Lion', 'Fish'] },
        { name: 'Fish', image: 'images/fish.png', options: ['Bird', 'Cat'] },
        { name: 'Bird', image: 'images/bird.png', options: ['Elephant', 'Dog'] }
    ],
    fruits: [
        { name: 'Apple', image: 'images/apple.png', options: ['Banana', 'Grape'] },
        { name: 'Banana', image: 'images/banana.png', options: ['Grape', 'Apple'] },
        { name: 'Orange', image: 'images/orange.png', options: ['Strawberry', 'Banana'] },
        { name: 'Grape', image: 'images/grape.png', options: ['Apple', 'Watermelon'] },
        { name: 'Strawberry', image: 'images/strawberry.png', options: ['Orange', 'Mango'] },
        { name: 'Watermelon', image: 'images/watermelon.png', options: ['Mango', 'Apple'] },
        { name: 'Mango', image: 'images/mango.png', options: ['Banana', 'Strawberry'] }
    ]
};


let currentCategoryData = [];
let currentQuestionIndex = 0;
let score = 0;
let isMusicPlaying = false; // Penanda untuk memastikan musik hanya dimulai sekali

// Elemen DOM
const mainInstruction = document.getElementById('main-instruction');
const categoryButtons = document.querySelector('.category-buttons');
const gameArea = document.getElementById('game-area');
const dropZone = document.getElementById('drop-zone');
const gameImage = document.getElementById('game-image');
const dropZoneText = document.getElementById('drop-zone-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');

// Elemen Audio
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');
const backgroundMusic = document.getElementById('background-music'); // <-- BARIS BARU

// Fungsi untuk kembali ke menu utama
function goBack() {
    gameArea.classList.add('hidden');
    mainInstruction.classList.remove('hidden');
    categoryButtons.classList.remove('hidden');
}

// Fungsi untuk memulai Kategori
function showCategory(category) {
    // --> BLOK KODE BARU UNTUK MEMUTAR MUSIK <--
    if (!isMusicPlaying) {
        backgroundMusic.volume = 0.3; // Atur volume agar tidak terlalu keras
        backgroundMusic.play();
        isMusicPlaying = true;
    }
    // --> AKHIR BLOK KODE BARU <--

    currentCategoryData = shuffleArray([...data[category]]);
    currentQuestionIndex = 0;
    score = 0;

    mainInstruction.classList.add('hidden');
    categoryButtons.classList.add('hidden');
    gameArea.classList.remove('hidden');
    loadQuestion();
}

// ... Sisa kode JavaScript lainnya tetap sama persis ...
// Fungsi memuat pertanyaan
function loadQuestion() {
    feedback.innerText = '';
    dropZone.classList.remove('correct', 'wrong');
    dropZoneText.innerText = 'Letakkan jawaban di sini';

    const question = currentCategoryData[currentQuestionIndex];
    gameImage.src = question.image;
    dropZone.dataset.answer = question.name;

    const options = shuffleArray([...question.options, question.name]);

    optionsContainer.innerHTML = '';
    options.forEach(option => {
        const optionElement = document.createElement('div');
        optionElement.className = 'draggable-option';
        optionElement.innerText = option;
        optionElement.draggable = true;
        optionElement.dataset.name = option;
        optionsContainer.appendChild(optionElement);
    });

    addDragListeners();
}

// Menambahkan event listener untuk drag and drop
function addDragListeners() {
    const draggables = document.querySelectorAll('.draggable-option');
    
    draggables.forEach(draggable => {
        draggable.addEventListener('dragstart', () => {
            draggable.classList.add('dragging');
        });

        draggable.addEventListener('dragend', () => {
            draggable.classList.remove('dragging');
        });
    });

    dropZone.addEventListener('dragover', e => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', e => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        const draggingElement = document.querySelector('.dragging');
        checkAnswer(draggingElement.dataset.name);
    });
}

// Memeriksa jawaban
function checkAnswer(selectedName) {
    const correctAnswer = dropZone.dataset.answer;

    if (selectedName === correctAnswer) {
        correctSound.play();
        score++;
        feedback.innerText = 'Hebat, Benar! 👍';
        feedback.style.color = '#2ecc71';
        dropZone.classList.add('correct');
        dropZoneText.innerText = correctAnswer;
        optionsContainer.innerHTML = '';

        setTimeout(nextQuestion, 1500);
    } else {
        wrongSound.play();
        feedback.innerText = 'Ups, coba lagi ya!';
        feedback.style.color = '#e74c3c';
        dropZone.classList.add('wrong');
        
        setTimeout(() => {
            dropZone.classList.remove('wrong');
            feedback.innerText = '';
        }, 1000);
    }
}

// Lanjut ke pertanyaan berikutnya
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentCategoryData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Menampilkan hasil akhir
function showResult() {
    gameArea.innerHTML = `
        <h2>Hore, Selesai! 🎉</h2>
        <p style="font-size:1.5em;">Nilai kamu:</p>
        <p style="font-size:2em; color:#e67e22;">${score} dari ${currentCategoryData.length} benar</p>
        <button class="category-buttons" onclick="location.reload()">Main Lagi!</button>
    `;
}

// Fungsi untuk mengacak array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}