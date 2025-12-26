const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsEl = document.getElementById("results");
const sagasEl = document.getElementById("sagas");
const themeToggle = document.getElementById("themeToggle");

/* Load One Piece Sagas */
async function loadSagas() {
  try {
    const res = await fetch("https://api.api-onepiece.com/v2/sagas/en");
    const data = await res.json();

    data.forEach(saga => {
      const li = document.createElement("li");
      li.textContent = saga.title;
      sagasEl.appendChild(li);
    });
  } catch {
    sagasEl.innerHTML = "<li>Failed to load sagas</li>";
  }
}

/* Search Anime (Jikan) */
searchBtn.addEventListener("click", async () => {
  const query = searchInput.value.trim();
  if (!query) return;

  resultsEl.innerHTML = "Loading...";

  try {
    const res = await fetch(
      `https://api.jikan.moe/v4/anime?q=${query}&limit=8`
    );
    const data = await res.json();

    resultsEl.innerHTML = "";

    data.data.forEach(anime => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${anime.images.jpg.image_url}">
        <h3>${anime.title}</h3>
        <p>⭐ ${anime.score || "N/A"}</p>
      `;
      resultsEl.appendChild(card);
    });

  } catch {
    resultsEl.innerHTML = "Failed to load data";
  }
});

/* Theme toggle */
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("light") ? "🌙" : "☀️";
});

/* Init */
loadSagas();
