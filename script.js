const urlInput = document.getElementById('url-input');
const shortenBtn = document.getElementById('shorten-btn');
const resultSection = document.getElementById('result-section');
const shortUrlSpan = document.getElementById('short-url');
const copyBtn = document.getElementById('copy-btn');
const loader = document.getElementById('loader');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history');

// Load history from LocalStorage
let linkHistory = JSON.parse(localStorage.getItem('linkHistory')) || [];

// Event Listeners
shortenBtn.addEventListener('click', shortenUrl);
copyBtn.addEventListener('click', () => copyToClipboard(shortUrlSpan.textContent));
clearHistoryBtn.addEventListener('click', clearHistory);
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') shortenUrl();
});

// Initial Render
renderHistory();

async function shortenUrl() {
    const originalUrl = urlInput.value.trim();

    if (!isValidUrl(originalUrl)) {
        alert('Please enter a valid URL (e.g., https://google.com)');
        return;
    }

    // UI Loading State
    shortenBtn.disabled = true;
    loader.style.display = 'block';
    resultSection.style.display = 'none';

    try {
        // Using TinyURL API (No Key Required)
        const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(originalUrl)}`);

        if (!response.ok) throw new Error('Network response was not ok');

        const shortUrl = await response.text();

        // Update UI
        shortUrlSpan.textContent = shortUrl;
        resultSection.style.display = 'flex';

        // Save to History
        addToHistory(originalUrl, shortUrl);

    } catch (error) {
        console.error('Error:', error);
        alert('Failed to shorten URL. Please try again.');
    } finally {
        shortenBtn.disabled = false;
        loader.style.display = 'none';
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    });
}

function addToHistory(original, short) {
    // Add to beginning of array
    linkHistory.unshift({ original, short, date: new Date().toISOString() });

    // Keep only last 5 items
    if (linkHistory.length > 5) {
        linkHistory.pop();
    }

    localStorage.setItem('linkHistory', JSON.stringify(linkHistory));
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = '';

    if (linkHistory.length === 0) {
        historyList.innerHTML = '<li class="empty-history">No recent links found.</li>';
        return;
    }

    linkHistory.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        li.innerHTML = `
            <a href="${item.short}" target="_blank" class="history-link">${item.short}</a>
            <span class="original-link">${item.original}</span>
            <i class="far fa-copy copy-icon" onclick="copyToClipboard('${item.short}')"></i>
        `;
        historyList.appendChild(li);
    });
}

function clearHistory() {
    linkHistory = [];
    localStorage.removeItem('linkHistory');
    renderHistory();
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}
