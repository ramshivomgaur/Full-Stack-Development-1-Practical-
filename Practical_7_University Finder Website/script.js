
const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const universityList = document.getElementById("universityList");
const message = document.getElementById("message");

// New university data source
const API_URL =
    "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json";

let allUniversities = [];

// Fetch university data
async function loadUniversities() {
    try {
        message.textContent = "Loading university database...";
        searchBtn.disabled = true;

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load university data.");
        }

        allUniversities = await response.json();

        message.textContent =
            "University database loaded. Enter a country to search.";

    } catch (error) {
        console.error("API Error:", error);
        message.textContent =
            "Unable to load data. Please check your internet connection.";

    } finally {
        searchBtn.disabled = false;
    }
}

// Search universities
function searchUniversities() {

    const country = countryInput.value.trim();

    universityList.innerHTML = "";

    if (country === "") {
        message.textContent = "Please enter a country name.";
        return;
    }

    if (allUniversities.length === 0) {
        message.textContent = "University data is not loaded yet.";
        return;
    }

    const results = allUniversities.filter(university =>
        university.country &&
        university.country.toLowerCase() === country.toLowerCase()
    );

    if (results.length === 0) {
        message.textContent = "No universities found!";
        return;
    }

    results.forEach(university => {

        const card = document.createElement("div");
        card.className = "university-card";

        const name = document.createElement("h3");
        name.textContent = university.name || "Unknown University";

        const state = document.createElement("p");
        state.textContent =
            "State: " +
            (university["state-province"] || "Not Available");

        const website = document.createElement("a");

        const websiteURL = university.web_pages?.[0];

        if (websiteURL) {
            website.textContent = "Visit Website";
            website.href = websiteURL;
            website.target = "_blank";
            website.rel = "noopener noreferrer";
        } else {
            website.textContent = "Website Not Available";
        }

        card.appendChild(name);
        card.appendChild(state);
        card.appendChild(website);

        universityList.appendChild(card);
    });

    message.textContent =
        `Found ${results.length} universities in ${country}.`;
}

// Search button
searchBtn.addEventListener("click", searchUniversities);

// Enter key search
countryInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchUniversities();
    }
});

// Load data when website opens
loadUniversities();