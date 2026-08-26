// Controle de Tamanho da Fonte
let currentFontSize = 16;

function changeFontSize(delta) {
    currentFontSize += delta * 2;
    if (currentFontSize < 12) currentFontSize = 12;
    if (currentFontSize > 24) currentFontSize = 24;
    document.documentElement.style.setProperty('--font-size-base', currentFontSize + 'px');
}

function resetFontSize() {
    currentFontSize = 16;
    document.documentElement.style.setProperty('--font-size-base', '16px');
}

// Controle de Alto Contraste
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

// Leitura em Voz Alta (Web Speech API)
let speechSynth = window.speechSynthesis;
let speechUtterance = null;

function readPage() {
    if ('speechSynthesis' in window) {
        // Cancela leitura atual caso já esteja rodando
        speechSynth.cancel();

        // Obtém o texto do cabeçalho e do conteúdo principal
        const textToRead = document.querySelector('header').innerText + ". " + document.querySelector('main').innerText;
        
        speechUtterance = new SpeechSynthesisUtterance(textToRead);
        speechUtterance.lang = 'pt-BR';
        speechUtterance.rate = 1.0;

        speechSynth.speak(speechUtterance);
    } else {
        alert("Seu navegador não suporta a funcionalidade de leitura em voz alta.");
    }
}

function stopSpeech() {
    if ('speechSynthesis' in window && speechSynth.speaking) {
        speechSynth.cancel();
    }
}