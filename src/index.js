import { fetchCountries } from "./js/fetchCountries";

const searchInput = document.querySelector(".search-input");
const infoList = document.querySelector(".info-list");
const selectMenu = document.querySelector(".selectMenu");

searchInput.value = ""

let countiesArray = [];
fetchCountries("https://restcountries.com/v3.1/all?fields=flags,name,capital,languages,population")
    .then(counties => countiesArray = counties);

const searchInputEvent = (e) => {
    e.preventDefault();
    const searchValue = e.target.value.toLowerCase();
    const filtered = countiesArray.filter(country => country.name.common.toLowerCase().includes(searchValue));
    if (searchInput.value.length === 0) {
        selectMenu.innerHTML = "";
        return;
    }
    if (filtered.length >= 10) {
        PNotify.alert({
            title: "Error",
            text: "Too many matches found. Please enter a more specific query",
            type: "error",
            delay: 1500
        });
        return;
    }
    if (filtered.length >= 1 && filtered.length <= 9) {
        selectMenu.innerHTML = filtered.map(country => `
            <li><button class="selectedBtn">${country.name.common}</button></li>
        `).join('');
        selectMenu.addEventListener("click", e => {
            e.preventDefault();
            if (e.target.tagName === "BUTTON") {
                console.log(e.target.outerText);
                searchInput.value = e.target.outerText;
                const country = countiesArray.find(c => c.name.common === e.target.outerText);
                if (country) {
                    infoList.innerHTML = `
                        <h2>${country.name.common}</h2>
                        <div>
                            <p><strong>Capital:</strong> ${country.capital}</p>
                            <p><strong>Population:</strong> ${country.population}</p>
                            <p><strong>Languages:</strong> ${Object.values(country.languages).join(', ')}</p>
                        </div>
                        <img src="${country.flags.png}">
                    `;
                    selectMenu.innerHTML = "";
                }
            }
        });
    }
    if (filtered.length === 1) {
        filtered.forEach(f => f.name.common);
        infoList.innerHTML = filtered.map(country => `
            <h2>${country.name.common}</h2>
            <div>
                <p><strong>Capital:</strong> ${country.capital}</p>
                <p><strong>Population:</strong> ${country.population}</p>
                <p><strong>Languages:</strong> ${Object.values(country.languages).join(', ')}</p>
            </div>
            <img src="${country.flags.png}">
        `).join('')
        
    };
    // console.clear()
    // filtered.forEach(f => console.log(f));
};

searchInput.addEventListener("blur", () => {
    setTimeout(() => {
        selectMenu.innerHTML = "";
    }, 200)
    
});
searchInput.addEventListener("input", _.debounce(searchInputEvent, 500));
