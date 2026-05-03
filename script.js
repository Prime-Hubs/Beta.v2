// Soul Archive Core System
let allAnime = [];
let currentPage = 1;
const itemsPerPage = 12;
let filteredAnime = [];

// Expandable JSON list (add your .json files here)
const animeFiles = [
    "data/ichigo-kurosaki.json",
    "data/bleach-tybw.json",
    "data/rukia-kuchiki.json",
    "data/kenpachi.json",
    "data/toshiro-hitsugaya.json",
    "data/bleach-thousand-year-blood-war.json"
    // 🔥 Add up to 1000+ JSON files here
];

async function loadAllAnime() {
    allAnime = [];
    for (const file of animeFiles) {
        try {
            const response = await fetch(file);
            if (response.ok) {
                const data = await response.json();
                allAnime.push(data);
            }
        } catch (e) { console.warn(e); }
    }
    filteredAnime = [...allAnime];
    document.getElementById("totalAnimeCount").innerText = allAnime.length;
    currentPage = 1;
    renderCards();
    updatePagination();
}

function renderCards() {
    const container = document.getElementById("cardsContainer");
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageAnime = filteredAnime.slice(start, end);

    if (pageAnime.length === 0) {
        container.innerHTML = `<div class="loading-soul">⚔️ No soul reapers found. Try another search.</div>`;
        return;
    }

    container.innerHTML = pageAnime.map(anime => `
        <div class="anime-card">
            <img class="card-banner" src="${anime.bannerImage || 'https://placehold.co/400x170/1f1914/f5c542?text=Soul+Archive'}" alt="${anime.title.english}" loading="lazy">
            <div class="card-content">
                <div class="card-title">${anime.title.english}</div>
                <div class="card-romaji">${anime.title.romaji} • ${anime.title.kanji || ''}</div>
                <div class="card-stats">
                    <span>⚔️ ${anime.type}</span>
                    <span>🎴 ${anime.episodes} eps</span>
                    <span>⭐ ${anime.score}</span>
                </div>
                <div class="card-synopsis">${anime.synopsis.substring(0, 130)}...</div>
                <div class="button-group-card">
                    <a href="${anime.links.customLinks[0]?.url || '#'}" class="card-btn">🌐 Site</a>
                    <a href="${anime.links.telegramChannels[0]?.url || '#'}" class="card-btn">📢 TG Update</a>
                    <a href="${anime.links.telegramGroups[0]?.url || '#'}" class="card-btn">💬 Group</a>
                    <a href="#" class="card-btn">⬇️ Download</a>
                </div>
            </div>
        </div>
    `).join('');
}

function filterAnime() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const genre = document.getElementById("genreFilter").value;

    filteredAnime = allAnime.filter(anime => {
        const matchesSearch = anime.title.english.toLowerCase().includes(searchTerm) ||
                              anime.title.romaji.toLowerCase().includes(searchTerm);
        const matchesGenre = genre === "all" || (anime.genres && anime.genres.includes(genre));
        return matchesSearch && matchesGenre;
    });
    currentPage = 1;
    renderCards();
    updatePagination();
}

function updatePagination() {
    const totalPages = Math.ceil(filteredAnime.length / itemsPerPage);
    document.getElementById("pageInfo").innerText = `Page ${currentPage} of ${totalPages || 1}`;
    document.getElementById("prevBtn").disabled = currentPage === 1;
    document.getElementById("nextBtn").disabled = currentPage === totalPages || totalPages === 0;
}

function nextPage() {
    const totalPages = Math.ceil(filteredAnime.length / itemsPerPage);
    if (currentPage < totalPages) { currentPage++; renderCards(); updatePagination(); }
}
function prevPage() {
    if (currentPage > 1) { currentPage--; renderCards(); updatePagination(); }
}

// Event listeners
document.addEventListener("DOMContentLoaded", () => {
    loadAllAnime();
    document.getElementById("prevBtn").addEventListener("click", prevPage);
    document.getElementById("nextBtn").addEventListener("click", nextPage);
    document.getElementById("searchInput").addEventListener("input", filterAnime);
    document.getElementById("genreFilter").addEventListener("change", filterAnime);

    // Legal Modal
    const modal = document.getElementById("legalModal");
    const legalBtn = document.getElementById("footerLegalBtn");
    const closeBtn = document.getElementById("closeModalBtn");
    if (legalBtn) legalBtn.onclick = () => modal.style.display = "flex";
    if (closeBtn) closeBtn.onclick = () => modal.style.display = "none";
    window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
});
