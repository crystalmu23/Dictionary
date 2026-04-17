const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const wordTitle = document.getElementById("word-title");
const pronunciation = document.getElementById("pronunciation");
const audio = document.getElementById("audio");
const definitionsContainer = document.getElementById("definitions");
const synonymsContainer = document.getElementById("synonyms");
const errorMessage = document.getElementById("error-message");
const saveButton = document.getElementById("save-word");
const savedWordsList = document.getElementById("saved-words-list");
const themeToggle = document.getElementById("theme-toggle");

let savedWords = JSON.parse(localStorage.getItem("savedWords")) || [];

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const word = input.value.trim();
  if (!word) return;

  clearUI();

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!response.ok) throw new Error();

    const data = await response.json();
    displayData(data[0]);
  } catch {
    showError("Word not found or API error");
  }
});

function displayData(data) {
  wordTitle.textContent = data.word || "No word found";
  pronunciation.textContent = data.phonetic || "No pronunciation available";

  if (data.phonetics && data.phonetics.length > 0) {
    const audioSrc = data.phonetics.find(p => p.audio)?.audio;
    if (audioSrc) {
      audio.src = audioSrc;
      audio.classList.remove("hidden");
    }
  }

  if (!data.meanings || data.meanings.length === 0) {
    definitionsContainer.textContent = "No definitions found";
    return;
  }

  data.meanings.forEach(meaning => {
    const part = document.createElement("p");
    part.textContent = `(${meaning.partOfSpeech || "unknown"})`;

    const defList = document.createElement("ul");

    meaning.definitions.forEach(def => {
      const li = document.createElement("li");
      li.textContent = def.definition;
      defList.appendChild(li);
    });

    definitionsContainer.appendChild(part);
    definitionsContainer.appendChild(defList);

    if (meaning.synonyms && meaning.synonyms.length > 0) {
      const syn = document.createElement("p");
      syn.textContent = "Synonyms: " + meaning.synonyms.join(", ");
      synonymsContainer.appendChild(syn);
    }
  });

  saveButton.classList.remove("hidden");
  saveButton.onclick = () => saveWord(data.word);
}

function saveWord(word) {
  if (!savedWords.includes(word)) {
    savedWords.push(word);
    localStorage.setItem("savedWords", JSON.stringify(savedWords));
    renderSavedWords();
  }
}

function removeWord(word) {
  savedWords = savedWords.filter(w => w !== word);
  localStorage.setItem("savedWords", JSON.stringify(savedWords));
  renderSavedWords();
}

function renderSavedWords() {
  savedWordsList.innerHTML = "";

  savedWords.forEach(word => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = word;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.classList.add("remove-btn");

    removeBtn.onclick = () => removeWord(word);

    li.appendChild(text);
    li.appendChild(removeBtn);
    savedWordsList.appendChild(li);
  });
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function clearUI() {
  wordTitle.textContent = "";
  pronunciation.textContent = "";
  audio.src = "";
  audio.classList.add("hidden");
  definitionsContainer.innerHTML = "";
  synonymsContainer.innerHTML = "";
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
  saveButton.classList.add("hidden");
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

renderSavedWords();