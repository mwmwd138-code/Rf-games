const games = [
  { name: "برا السالفة", description: "لعبة جماعية ممتعة", url: "./barra-alsalfa/", icon: "🕵️" },
  { name: "لوڨارو", description: "لعبة الذئب الجماعية — اكتشف، ناقش، واخدع!", url: "./logaro/", icon: "🐺" },
];

const grid = document.getElementById("gamesGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("gameCount");

function renderGames(query = "") {
  const filtered = games.filter(game =>
    (game.name + " " + game.description).toLowerCase().includes(query.toLowerCase())
  );

  count.textContent = `${filtered.length} ألعاب`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-icon">🕹️</div>
      <h3>ما لقيناش اللعبة</h3>
      <p>جرّب كلمة بحث أخرى.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(game => `
    <article class="game-card">
      <div class="game-cover">${game.icon || "🎮"}</div>
      <div class="game-info">
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        <a class="play-link" href="${game.url}">العب الآن ←</a>
      </div>
    </article>
  `).join("");
}

search.addEventListener("input", e => renderGames(e.target.value));

document.getElementById("menuBtn").addEventListener("click", () =>
  document.getElementById("nav").classList.toggle("open")
);

document.querySelectorAll("#nav a").forEach(a =>
  a.addEventListener("click", () =>
    document.getElementById("nav").classList.remove("open")
  )
);

document.getElementById("year").textContent = new Date().getFullYear();

renderGames();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("./sw.js").catch(() => {})
  );
}
