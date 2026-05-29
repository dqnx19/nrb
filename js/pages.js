const header = document.querySelector("header");
const main = document.querySelector("main");
const footer = document.querySelector("footer");

header.innerHTML = `
    <div class="app-drawer-wrapper"></div>
    <button onclick="showHome()" class="logo">
        <img src="img/icons/logo.svg">
    </button>
`
function showHome() {
    document.title = "Home Page - SRB"
    main.innerHTML = `
    <h1>Home Page</h1>
    `
}

showHome();