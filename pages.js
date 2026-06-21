import { setContentOfHeader, setContentOfMain, setContentOfFooter, setTitle, setAttribute, setFavicon, scrollUp, importCSSFromList, importJSFromList } from "https://js.nether.click/nether.js"

setAttribute("html", "lang", "en")

setFavicon("img/icons/favicon.svg")

importCSSFromList([
    "https://modern-web.nether.click/components/css/all.css",
    "https://modern-web.nether.click/components/css/body.css",
    "https://modern-web.nether.click/components/css/header.css",
    "https://modern-web.nether.click/components/css/main.css",
    "https://modern-web.nether.click/components/css/footer.css",
    "https://modern-web.nether.click/components/css/section.css",
    "https://modern-web.nether.click/components/css/headings.css",
    "https://modern-web.nether.click/fonts/lexend/lexend.css",
    "https://modern-web.nether.click/components/css/logo.css",
    "https://modern-web.nether.click/components/css/app-drawer.css",
    "https://modern-web.nether.click/components/css/grouped-list.css"
])

importJSFromList([
    "https://nether.click/js/import-app-drawer.js",
    "https://modern-web.nether.click/components/js/app-drawer.js",
])

setContentOfHeader(`
    <div class="app-drawer-wrapper"></div>
    <button onclick="showHome()" class="logo">
        <img src="img/icons/logo.svg">
    </button>
`)

setContentOfFooter(`
    <button onclick="showHome()">
        <img src="img/icons/logo.svg">
    </button>
    <button onclick="showTerminal()">
        <img src="img/links-icons/terminal.svg">
    </button>
`)

window.showHome = showHome
window.showTerminal = showTerminal

function showHome() {
    scrollUp()
    setTitle("Nether Republic Bank")
    setContentOfMain(`
        <h1>Nether Republic Bank</h1>
        <section>
            <h2>Links</h2>
            <div class="grouped-list">
                <button class="item" onclick="showTerminal()">Terminal</button>
            </div>
        </section>
    `)
}

function showTerminal() {
    scrollUp()
    setTitle("Terminal - Nether Republic Bank")
    setContentOfMain(`
        <h1>Terminal</h1>
        <section>
            <div class="terminal">
                <div class="display"></div>
                <div class="number-buttons">
                    <button>1</button>
                    <button>2</button>
                    <button>3</button>
                    <button>4</button>
                    <button>5</button>
                    <button>6</button>
                    <button>7</button>
                    <button>8</button>
                    <button>9</button>
                </div>
                <div class="action-buttons">
                    <button>X</button>
                    <button><-</button>
                    <button>OK</button>
                </div>
            </div>
        </section>
    `)
}

showHome();