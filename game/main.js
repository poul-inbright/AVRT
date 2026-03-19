const { createApp } = Vue;

let items = [];

async function loadDB(){
    const response = await fetch(avrt.getDataURL);
    items = await response.json();
}

let shuffledData = [];
let currentIndex = 0;
let score = 0;

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

function initGame() {
    shuffledData = shuffle(items);
    showQuestion();
}

function showQuestion() {
    const currentItem = shuffledData[currentIndex];
    
    // Update Progress Bar
    const progress = ((currentIndex) / shuffledData.length) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;

    // Set Content
    document.getElementById('product-name').textContent = currentItem.name;
    document.getElementById('product-image').src = avrt.imageURL + currentItem.image;

    // Generate Options
    const options = generateOptions(currentItem.qty);
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    options.forEach(num => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-secondary btn-lg py-3 fw-bold option-btn';
        btn.textContent = `${num} Штук`;
        btn.onclick = () => handleAnswer(btn, num, currentItem.qty);
        optionsDiv.appendChild(btn);
    });
}

function generateOptions(correctValue) {
    let options = [correctValue];
    const allPossibleUnits = [...new Set(items.map(p => p.qty))];
    const distractors = allPossibleUnits.filter(u => u !== correctValue);
    const randomDistractors = shuffle(distractors).slice(0, 2);
    options.push(...randomDistractors);

    while(options.length < 3) {
        let randomNum = Math.floor(Math.random() * 20) + 1;
        if(!options.includes(randomNum)) options.push(randomNum);
    }
    console.log(options);
    return shuffle(options);
}

function handleAnswer(selectedBtn, chosenValue, correctValue) {
    const allButtons = document.querySelectorAll('#options button');
    allButtons.forEach(b => b.disabled = true);

    if (chosenValue === correctValue) {
        selectedBtn.classList.replace('btn-outline-secondary', 'btn-success');
        score++;
    } else {
        selectedBtn.classList.replace('btn-outline-secondary', 'btn-danger');
        // Highlight correct answer
        allButtons.forEach(b => {
            if (parseInt(b.textContent) === correctValue) {
                b.classList.replace('btn-outline-secondary', 'btn-success');
            }
        });
    }

    setTimeout(() => {
        currentIndex++;
        if (currentIndex < shuffledData.length) {
            showQuestion();
        } else {
            document.getElementById('progress-bar').style.width = '100%';
            showEndScreen();
        }
    }, 600);
}

function showEndScreen() {
    document.getElementById('game-container').classList.add('d-none');
    const endScreen = document.getElementById('end-screen');
    endScreen.classList.remove('d-none');
    document.getElementById('final-score').textContent = `${score} / ${shuffledData.length}`;
}

createApp({
    data(){
        return {
            auth: null,
            i18n: avrt.i18n.ukr
        }
    },
    async mounted(){
        this.auth = avrt.commonAuthGateway() 
        if(this.auth.i18n){
            this.i18n = avrt.i18n[this.auth.i18n]
        }
        loadDB().then(function(){
            initGame();
        })
    },
    methods: {

    }
}).mount("#app");
