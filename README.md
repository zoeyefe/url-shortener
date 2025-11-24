# LinkShorty - URL Shortener 🔗

A simple, fast, and free URL shortener powered by the TinyURL API.

## 🌟 Features

- **Instant Shortening**: Converts long URLs into compact `tinyurl.com` links.
- **Copy to Clipboard**: One-click copy functionality.
- **History**: Remembers your last 5 shortened links using LocalStorage.
- **No API Key Needed**: Uses the public TinyURL API endpoint.

## 🛠️ Technologies Used

- HTML5
- CSS3 (Flexbox, Animations)
- JavaScript (Fetch API, LocalStorage)
- TinyURL API

## 🚀 How to Run

1.  Clone the repository.
2.  Open `index.html` in your browser.
3.  Paste a link and click "Shorten"!

## 💡 Code Highlight

Using the simple TinyURL API endpoint:

```javascript
const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(originalUrl)}`);
const shortUrl = await response.text();
```
