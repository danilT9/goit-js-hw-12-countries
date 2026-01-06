export const fetchCountries = (searchQuery) => {
    return fetch(searchQuery)
    .then(res => res.json())
}