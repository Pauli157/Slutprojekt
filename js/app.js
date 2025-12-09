// Hämta element från HTML
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsSection = document.getElementById("resultsSection");
const resultsTitle = document.getElementById("resultsTitle");
const resultsGrid = document.getElementById("resultsGrid");
const sortSelect = document.getElementById("sortSelect");

// Array som sparar senaste sökresultaten
let currentMeals = []; // sparar senaste sökresultaten

// EVENTLYSSNARE

// Klick på sök-knappen
searchBtn.addEventListener("click", handleSearch);

// Ändring av sortering dropdown
sortSelect.addEventListener("change", () => {
  renderMeals(sortMeals(currentMeals)); // rendera om sorterade resultat
});

// Tryck på Enter i sökfältet
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleSearch();
});

// FUNKTIONER

// Hantera sökning
function handleSearch() {
  const query = searchInput.value.trim();

  if (query === "") {
    alert("Skriv något att söka på!");
    return;
  }

  fetchMeals(query);
}

// Hämta data från TheMealDB API
async function fetchMeals(query) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    // Spara resultat i global array
    currentMeals = data.meals || [];

    // Visa resultat på sidan
    showResults(query, currentMeals);
  } catch (error) {
    console.error("Fetch error:", error);
    resultsTitle.textContent = "Ett fel uppstod.";
  }
}

// Visa resultat på sidan
function showResults(query, meals) {
  // Avdölj resultatsektionen
  resultsSection.classList.remove("hidden");

  // Om inga resultat
  if (!meals || meals.length === 0) {
    resultsTitle.textContent = `Inga träffar för "${query}"`;
    resultsGrid.innerHTML = `<p class="no-results">Försök med ett annat sökord.</p>`;
    return;
  }

// Visa antal resultat
  resultsTitle.textContent = `${meals.length} resultat för "${query}"`;

  // Sortera resultat baserat på valt alternativ
  const sorted = sortMeals(meals);

  // Rendera resultaten
  renderMeals(sorted);
}

// Sortera arrayen med recept
function sortMeals(meals) {
  const sortType = sortSelect.value;

  // Kopiera array så vi inte förstör originalordningen
  const sorted = [...meals];

  if (sortType === "az") {
    sorted.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
  } else if (sortType === "za") {
    sorted.sort((a, b) => b.strMeal.localeCompare(a.strMeal));
  }

  return sorted;
}

// Rendera receptkort på sidan
function renderMeals(meals) {
  resultsGrid.innerHTML = ""; // töm tidigare resultat

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");

    // Lägg in bild och titel
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h3>${meal.strMeal}</h3>
    `;

// Lägg till i grid
    resultsGrid.appendChild(card);
  });
}
