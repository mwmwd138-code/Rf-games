const games = [
  // لإضافة لعبة: انسخ السطر التالي وغيّر الاسم والوصف والرابط والرمز.
  // { name: "برا السالفة", description: "لعبة جماعية ممتعة", url: "./barra-alsalfa/", icon: "🕵️" },
];
const grid = document.getElementById("gamesGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("gameCount");

function renderGames(query = "") {
  const filtered = games.filter(game => (game.name + " " + game.description).toLowerCase().includes(query.toLowerCase()));
  count.textContent = `${filtered.length} ألعاب`;
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🕹️</div><h3>${games.length ? "ما لقيناش اللعبة" : "مكتبتك جاهزة!"}</h3><p>${games.length ? "جرّب كلمة بحث أخرى." : "لم تتم إضافة ألعاب بعد. ارفع مجلد كل لعبة داخل المستودع، ثم أضف بطاقتها في ملف script.js."}</p></div>`;
    return;
  }
  grid.innerHTML = filtered.map(game => `<article class="game-card"><div class="game-cover">${game.icon || "🎮"}</div><div class="game-info"><h3>${game.name}</h3><p>${game.description}</p><a class="play-link" href="${game.url}">العب الآن ←</a></div></article>`).join("");
}
search.addEventListener("input", e => renderGames(e.target.value));
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
renderGames();
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
