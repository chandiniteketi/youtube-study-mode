# 🎓 YouTube Study Mode

A Chrome extension that transforms YouTube into a distraction-free learning platform by removing recommendations, hiding distracting sections, and redirecting YouTube Shorts.

## ✨ Features

- 🚫 Hide YouTube Shorts
- 🚫 Remove recommended videos
- 🚫 Hide "People Also Watched" sections
- 🚫 Remove distracting sidebars
- 🔄 Automatically redirect Shorts to the YouTube homepage
- 🎯 Focus on learning without distractions

## 📸 Preview

YouTube becomes a cleaner, study-focused environment with unnecessary recommendations removed.

## 🛠️ Tech Stack

- JavaScript
- HTML
- CSS
- Chrome Extensions Manifest V3

## 📂 Project Structure

```text
youtube-study-mode/
│
├── manifest.json
├── content.js
├── styles.css
└── README.md
```

## 🚀 Installation

### Method 1: Load Unpacked Extension

1. Clone the repository:

```bash
git clone https://github.com/chandiniteketi/youtube-study-mode.git
```

2. Open Chrome and go to:

```text
chrome://extensions
```

3. Enable **Developer Mode**.

4. Click **Load Unpacked**.

5. Select the project folder.

6. Open YouTube and enjoy distraction-free studying.

## 🔧 How It Works

The extension injects custom JavaScript and CSS into YouTube pages to:

- Hide recommendation sections
- Remove Shorts shelves
- Hide distracting horizontal cards
- Redirect `/shorts/*` URLs to the YouTube homepage

Example:

```javascript
if (window.location.pathname.startsWith("/shorts/")) {
    window.location.replace("https://www.youtube.com/");
}
```

## 🎯 Use Cases

- Students preparing for exams
- Developers watching tutorials
- Online learners
- Productivity enthusiasts
- Anyone wanting a cleaner YouTube experience

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Chandini Teketi**

GitHub: https://github.com/chandiniteketi

