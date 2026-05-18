const main = document.querySelector("main");

document.querySelector("header").innerHTML = `
<div class="app-drawer-wrapper"></div>
<img src="img/icons/logo.svg">
<button onclick="showHome()">Home Page</button>
`
function showHome() {
    document.title = "Home Page - SRB"
    main.innerHTML = `
    <h1>Home Page</h1>
    `    
}

showHome();