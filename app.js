// app.js: what the page DOES.
// It takes the list of places from data.js and turns each one into a card.

// ---------- 1. Find the parts of the page we need ----------
// Each one is looked up by its id="..." in index.html.
const cardList = document.getElementById("card-list");
const categoryFilter = document.getElementById("category-filter");
const neighborhoodFilter = document.getElementById("neighborhood-filter");
const resultCount = document.getElementById("result-count");

// ---------- 2. Build one card ----------
// Takes ONE place and returns the HTML for its card.
function createCard(place) {
  return `
    <article class="card">
      <span class="tag">${place.category}</span>
      <h2>${place.name}</h2>
      <p class="neighborhood">📍 ${place.neighborhood}</p>
      <p>${place.description}</p>
      <p class="cost">${place.cost}</p>
    </article>
  `;
}

// ---------- 3. Show a list of places on the page ----------
function renderCards(placesToShow) {
  // Clear out whatever cards were there before
  cardList.innerHTML = "";

  if (placesToShow.length === 0) {
    cardList.innerHTML = `<p class="empty-message">No places found.</p>`;
  }

  for (const place of placesToShow) {
    cardList.innerHTML += createCard(place);
  }

  resultCount.textContent = `Showing ${placesToShow.length} places`;
}

// ---------- 4. Fill the dropdowns ----------
// A Set keeps just one copy of each option.
function buildFilterOptions(dropdown, values) {
  for (const value of new Set(values)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    dropdown.appendChild(option);
  }
}

// Some places list more than one neighborhood, separated by a slash.
function getNeighborhoods(place) {
  return place.neighborhood.split("/").map(name => name.trim());
}

// ---------- 5. When either dropdown changes, filter the cards ----------
function applyFilters() {
  const chosenCategory = categoryFilter.value;
  const chosenNeighborhood = neighborhoodFilter.value;

  const matches = places.filter(function (place) {
    const matchesCategory = chosenCategory === "All" || place.category === chosenCategory;
    const matchesNeighborhood = chosenNeighborhood === "" || getNeighborhoods(place).includes(chosenNeighborhood);
    return matchesCategory && matchesNeighborhood;
  });
  renderCards(matches);
}

categoryFilter.addEventListener("change", applyFilters);
neighborhoodFilter.addEventListener("change", applyFilters);

// ---------- 6. Start the app! ----------
buildFilterOptions(categoryFilter, places.map(place => place.category));
buildFilterOptions(neighborhoodFilter, places.flatMap(getNeighborhoods).sort());
applyFilters();
