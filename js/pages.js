const main = document.querySelector("main");

document.querySelector("header").innerHTML = `
<img src="img/icons/favicon.svg">
<button onclick="showHome()">Home Page</button>
`
function showHome() {
    document.title = "Home Page - SRB"
    main.innerHTML = `
    <h1>Home Page</h1>
    `    
}

showHome();