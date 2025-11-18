const sections = document.querySelectorAll('.story-section');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const skipBtn = document.getElementById('skipBtn');
const restartBtn = document.getElementById('restartBtn');
const progress = document.getElementById('progress');
const body = document.body;

let currentIndex = 0;
let typingInterval;
let isTyping = false;

// Typing per kalimat (pisah per titik)
function typeText(section) {
    const p = section.querySelector('p');
    const fullText = p.getAttribute('data-text');
    const sentences = fullText.match(/[^.!?]+[.!?]?/g) || [fullText];
    p.textContent = '';
    let i = 0;
    isTyping = true;

    typingInterval = setInterval(() => {
        if (i < sentences.length) {
            p.textContent += (i === 0 ? '' : ' ') + sentences[i].trim();
            i++;
        } else {
            clearInterval(typingInterval);
            isTyping = false;
        }
    }, 400); // 400ms per kalimat
}

// Update section aktif, background & progress
function updateSections() {
    sections.forEach((section, idx) => {
        section.classList.remove('active');
        section.style.display = 'none';
    });

    const currentSection = sections[currentIndex];
    currentSection.classList.add('active');
    currentSection.style.display = 'block';
    typeText(currentSection);

    // Background dinamis dengan transisi halus
    const bgColor = currentSection.getAttribute('data-bg') || '#1e3c72';
    body.style.background = bgColor;

    // Update progress
    progress.style.width = ((currentIndex + 1) / sections.length * 100) + '%';
}

// Tombol Next
nextBtn.addEventListener('click', () => {
    if (isTyping) return;
    if (currentIndex < sections.length - 1) {
        currentIndex++;
        updateSections();
    } else {
        alert("Kamu telah sampai di akhir cerita!");
    }
});

// Tombol Previous
prevBtn.addEventListener('click', () => {
    if (isTyping) return;
    if (currentIndex > 0) {
        currentIndex--;
        updateSections();
    }
});

// Tombol Skip
skipBtn.addEventListener('click', () => {
    if (isTyping) {
        clearInterval(typingInterval);
        const p = sections[currentIndex].querySelector('p');
        p.textContent = p.getAttribute('data-text');
        isTyping = false;
    }
});

// Tombol Restart
restartBtn.addEventListener('click', () => {
    currentIndex = 0;
    updateSections();
});

// Inisialisasi pertama
updateSections();
