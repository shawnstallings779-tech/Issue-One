// =======================================
// Issue One
// Main JavaScript File
// =======================================


// -------------------------
// Get HTML Elements
// -------------------------

console.log("Script Loaded!");
console.log(characters);


const searchBar = document.getElementById("searchBar");
const searchResults = document.getElementById("searchResults");


// -------------------------
// Initialize Website
// -------------------------

function init() {

    console.log("Issue One Loaded!");

    setupSearch();

}

init();


// -------------------------
// Search Setup
// -------------------------

function setupSearch() {

    searchBar.addEventListener("input", handleSearch);

}


// -------------------------
// Search Function
// -------------------------

function handleSearch(event) {

    const searchText = event.target.value.toLowerCase().trim();

    if(searchText === ""){

        clearResults();
        return;

    }

    const results = searchCharacters(searchText);

    displayResults(results);

}


// -------------------------
// Search Characters
// -------------------------

function searchCharacters(searchText){

    return characters.filter(character =>

        character.name.toLowerCase().includes(searchText)

    );

}


// -------------------------
// Display Results
// -------------------------

function displayResults(results){

    searchResults.innerHTML = "";

    if(results.length === 0){

        searchResults.innerHTML =
        `<div class="result-card">
            No Results Found
        </div>`;

        return;

    }

    results.forEach(character => {

        searchResults.innerHTML += `

        <div class="result-card">

            <h3>${character.name}</h3>

            <p>${character.publisher}</p>

            <small>${character.stories} Story Arcs</small>

        </div>

        `;

    });

}


// -------------------------
// Clear Results
// -------------------------

function clearResults(){

    searchResults.innerHTML = "";

}