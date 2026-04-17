# 📖 Wordly Dictionary SPA

Wordly is a modern, single-page dictionary application built using **HTML, CSS, and JavaScript**. It allows users to search for words and instantly view definitions, pronunciations, synonyms, and audio pronunciation using the Free Dictionary API.

The project focuses on dynamic DOM manipulation, API integration, and interactive UI design.

---

## ✨ Features

- 🔍 Word search functionality using a public dictionary API
- 📚 Displays definitions and part of speech
- 🔊 Audio pronunciation (when available)
- 🧠 Synonyms display
- ⭐ Save favorite words (stored in localStorage)
- 🌗 Dark / Light mode toggle with persistence
- ⚡ Dynamic UI updates without page refresh
- 🚨 Error handling for invalid or missing words

---

## 🚀 Technologies Used

- HTML5 – Page structure
- CSS3 – Styling and responsive UI
- JavaScript (ES6+) – Logic and interactivity
- Fetch API – External data retrieval
- Free Dictionary API – Word data source
- LocalStorage – Saving user preferences and words

---

## 🌐 API Used

This project uses the Free Dictionary API: https://dictionaryapi.dev/


---

## 📁 Project Structure
project-folder/
│
├── index.html
├── styles.css
└── script.js


---

## 🧠 How It Works

1. User enters a word into the search bar
2. JavaScript captures the input and sends a request to the API
3. API returns dictionary data (definitions, phonetics, etc.)
4. The app dynamically updates the page with results
5. Users can save words or toggle dark mode

---

## 💾 Local Storage Features

- Saved words persist even after refreshing the page
- Theme preference (dark/light mode) is remembered

---

## 🎨 UI & UX Highlights

- Modern glass-style results container
- Smooth hover effects on buttons
- Responsive layout for different screen sizes
- Animated theme transitions between light and dark modes

---

## ⚠️ Error Handling

The app gracefully handles:
- Empty search input
- Words not found in the API
- Network or fetch errors

User-friendly messages are displayed instead of breaking the UI.

---

## 📌 Future Improvements

- Clickable synonyms for instant search
- Loading animation while fetching data
- Remove individual saved words
- Word history feature
- Mobile-first layout improvements

---

## 🧑‍💻 Author

Developed as part of a JavaScript SPA learning project focused on API integration, DOM manipulation, and modern frontend development practices.

---

## 📜 License

This project is for educational purposes and can be freely modified and expanded.
