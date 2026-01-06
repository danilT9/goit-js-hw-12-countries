let e=document.querySelector(".search-input"),t=document.querySelector(".info-list"),n=document.querySelector(".selectMenu");e.value="";let o=[];fetch("https://restcountries.com/v3.1/all?fields=flags,name,capital,languages,population").then(e=>e.json()).then(e=>o=e),e.addEventListener("blur",()=>{setTimeout(()=>{n.innerHTML=""},200)}),e.addEventListener("input",_.debounce(a=>{a.preventDefault();let r=a.target.value.toLowerCase(),l=o.filter(e=>e.name.common.toLowerCase().includes(r));if(0===e.value.length){n.innerHTML="";return}l.length>=10?PNotify.alert({title:"Error",text:"Too many matches found. Please enter a more specific query",type:"error",delay:1500}):(l.length>=1&&l.length<=9&&(n.innerHTML=l.map(e=>`
            <li><button class="selectedBtn">${e.name.common}</button></li>
        `).join(""),n.addEventListener("click",a=>{if(a.preventDefault(),"BUTTON"===a.target.tagName){console.log(a.target.outerText),e.value=a.target.outerText;let r=o.find(e=>e.name.common===a.target.outerText);r&&(t.innerHTML=`
                        <h2>${r.name.common}</h2>
                        <div>
                            <p><strong>Capital:</strong> ${r.capital}</p>
                            <p><strong>Population:</strong> ${r.population}</p>
                            <p><strong>Languages:</strong> ${Object.values(r.languages).join(", ")}</p>
                        </div>
                        <img src="${r.flags.png}">
                    `,n.innerHTML="")}})),1===l.length&&(l.forEach(e=>e.name.common),t.innerHTML=l.map(e=>`
            <h2>${e.name.common}</h2>
            <div>
                <p><strong>Capital:</strong> ${e.capital}</p>
                <p><strong>Population:</strong> ${e.population}</p>
                <p><strong>Languages:</strong> ${Object.values(e.languages).join(", ")}</p>
            </div>
            <img src="${e.flags.png}">
        `).join("")))},500));
//# sourceMappingURL=http-rest-api-homework.691973c6.js.map
