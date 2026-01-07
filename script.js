const kartenDaten = [
    {
        title: "CPS",
        textVertical: "CPS (Cyber-Physical Systems) verbinden physische Prozesse mit digitalen Systemen, z. B. durch Sensoren, Aktoren und Software. Sie ermöglichen Echtzeitsteuerung und erfordern hohe Sicherheit.",
        textHorizontal: "CPS: Verbindung von realen Prozessen und digitalen Systemen, Echtzeitsteuerung, Sicherheit wichtig.",
        ptext: "Cyber-Physical Systems (CPS) integrieren physische Prozesse mit digitalen Komponenten. Sie nutzen Sensoren, Aktoren und Software, um Systeme in Echtzeit zu überwachen und zu steuern. Beispiele sind autonome Fahrzeuge, industrielle Automatisierung und Smart Grids. Sicherheit, Zuverlässigkeit und Datenschutz sind besonders wichtig, da Fehler oder Cyberangriffe direkte Auswirkungen auf die reale Welt haben können."
    },
    {
        title: "CPPS",
        textVertical: "CPPC (Cyber-Physical Production Systems) sind spezielle CPS für die Fertigung. Sie vernetzen Maschinen, Sensoren und Software, um Produktionsprozesse flexibel und effizient zu steuern.",
        textHorizontal: "CPPC: Vernetzte Produktionssysteme, flexible Steuerung, Effizienzsteigerung.",
        ptext: "Cyber-Physical Production Systems (CPPC) sind Cyber-Physical Systems, die speziell für die Produktion entwickelt wurden. Sie verbinden Maschinen, Sensoren und Software, um Produktionsprozesse in Echtzeit zu überwachen und anzupassen. Ziel ist eine flexible, effiziente und sichere Fertigung. Sicherheits- und Zuverlässigkeitsaspekte sind entscheidend, da Störungen direkte Auswirkungen auf die Produktion haben können."
    }
];

quadraten = [];

function init() {
    loadFromLocalStorage();
    menuTemplate();
    render();
}

kugelboolean = null;
let activeCardIndex = null;
let activeTextType = null;
let deletIndexWert = null;
let titleIndex = null;

function render() {
    let contentID = document.getElementById("renderContainerId");
    contentID.innerHTML = '';

    kartenDaten.forEach((karte, index) => {   // <--- index hinzugefügt
        contentID.innerHTML += `
          <div class="kartenClass">
            <div class="headContents">
            <div class = "deletbestägenClass" id = "deletIndex${index}" onclick = "bestätigenToggle(${index})">Delet Bestätigen</div>
            <div class="titleClass" onclick="toggleTitle(${index})" id="titleId${index}">${karte.title}</div>
              <div class = "buttons">
                  <div class="backClass" onclick="toggleDeckblatt(${index})">Erklärung</div>
                  <div class = "backClass2" onclick = "toggledeckblatt2(${index})">Kurz</div>
                  <div class = "backClass3" onclick = "toggledeckblatt3(${index})">Pr-Satz</div>
               </div>
            </div>

            <div class="textsContainer">
                 <div class="ptexClass" id = "pTextId${index}">${karte.ptext}
                    <div class = "kugelErklärung" id = "grünId${index}" onclick = "toggleKugle(${index})">Ändern</div>
                 </div>
                     
                 <div class="linealvertikal"></div>

                 <div class="deckblatClass " id="deckblatt${index}"></div>
                 <div class = "deckblattSmaller" id = "deckblattKleinerID${index}"></div>
                 <div class = "deckblattSmallest" id = "deckblattSmallestId${index}"></div>

                 <div id = "kurzTextId${index}" class="textverticalClass">${karte.textVertical}
                      <div  onclick = "twoToggleKugle(${index})" id="verticaleandernId${index}" class="verticalAendernClass">Ändern</div>
                 </div>
            </div>

            <div class="linealHorizontal"></div>
              <div class="textMinimalBelow" id = "minimalTextId${index}" >${karte.textHorizontal}
                 <div onclick = "threeToggleKugle(${index})" id="prüfEandernId${index}" class="prüfAendernClass">Ändern</div>
              </div>
          </div>
        `;
    });
}

function toggleDeckblatt(index) {
    const deckblatt = document.getElementById("deckblatt" + index);
    deckblatt.classList.toggle("hide");
}

function toggledeckblatt2(index) {
    const deckblatt2 = document.getElementById("deckblattKleinerID" + index);
    deckblatt2.classList.toggle("hide");
}

function toggledeckblatt3(index) {
    const deckblatt3 = document.getElementById("deckblattSmallestId" + index);
    deckblatt3.classList.toggle("hide")
}

function bestätigenToggle(index) {
    let deletIndex = document.getElementById('deletIndex' + index);
    deletIndex.classList.toggle('bastätigungRed');
    deletIndexWert = index;
}

function titleCheange(index) {
    let titleId = document.getElementById('titleId' + index);
    titleId.classList.toggle('bastätigungRed');
    titleIndex = index;
}

function menuTemplate() {
    const seidMenuIdInhalt = document.getElementById("seidMenuId");
    seidMenuIdInhalt.innerHTML = `
        <div class="inputContainer">
            <button type="button" onclick="search()">Search</button>
            <button type="button" onclick="addNeueCard()">Add neue Card</button>
            <button type="button" onclick="löschenCard()" id = löschenId>Card löschen</button>

            <input id="inputId" 
                   class="inputClass" 
                   type="text" 
                   placeholder="Gib bitte Thema ein was du suchst">
        </div>
         <div class = "implementChangeThemaInput">
               <input id = "themaInputId" type="text" placeholder = "Cheange Thema" class= "inputThema">
               <button onclick="cheangeTextErklaerung()">Text Implementieren</button>
        </div>  
        <div class="changeClass"> 
            <div class="changeÜberschrift"><textarea class = "erklärungAreaClass" name="ErklärungName" id="erklerungAreaId"> </textarea></div> 
            <div class="changeLinealvertikal"> <textarea class = "kurzErklärungClass" name="KurzErklärungName" id="kurzAreaId"> </textarea></div>
            <div class="changeLinealHorizontal"> <textarea class = "prAreaClass" name="PrName" id="prAreaId"> </textarea></div>
        </div>
    `;
}

function toggleKugle(index) {
    let grünKugel = document.getElementById('grünId' + index)
    grünKugel.classList.toggle('blauKugel');

    if (grünKugel.classList.contains('blauKugel')) { // Prüft, ob die Kugel jetzt blau ist
        activeCardIndex = index; // Karte aktiv: speichert Index der ausgewählten Karte
        activeTextType = "ptext";  // Feldtyp merken
    } else {
        activeCardIndex = null;// Karte deaktiviert: keine Karte aktiv
        activeTextType = null;
       // activePrType = null;
    }
}

function twoToggleKugle(index) {
    let verticaleandernId = document.getElementById('verticaleandernId' + index);
    verticaleandernId.classList.toggle('blauKugel');

    if (verticaleandernId.classList.contains('blauKugel')) {
        activeCardIndex = index;
        activeTextType = "kurz";  // Feldtyp merken
    } else {
        activeCardIndex = null;
        activeTextType = null;

    }
}

function threeToggleKugle(index) {
    let btn = document.getElementById('prüfEandernId' + index);
    btn.classList.toggle('blauKugel');

    if (btn.classList.contains('blauKugel')) {
        activeCardIndex = index;   // Karte merken
        activeTextType = "pr";     // Feldtyp merken
    } else {
        activeCardIndex = null;
        activeTextType = null;
    }
}

function  toggleTitle(index){
    activeCardIndex = index;
    activeTextType = "title";
    document.getElementById("titleId" + index).classList.toggle("blauKugel");
}

function cheangeTextErklaerung() {
if (activeCardIndex === null || activeTextType === null) {
        alert("Bitte zuerst eine Karte auswählen");
        return;
    }
if (activeTextType === "title") {
    let text = document.getElementById('themaInputId').value.trim();
    if (!text) return alert("Bitte Überschrift eingeben");

    document.getElementById('titleId' + activeCardIndex).innerText = text;
    kartenDaten[activeCardIndex].title = text;

    document.getElementById('themaInputId').value = "";
}

    if (activeCardIndex === null || activeTextType === null) {
        alert("Bitte zuerst eine Karte auswählen");
        return;
    }

    if (activeTextType === "ptext") {
        let text = document.getElementById('erklerungAreaId').value.trim();
        if (!text) return alert("Bitte Text eingeben");

        document.getElementById('pTextId' + activeCardIndex).innerHTML =
            text +
            `<div class="kugelErklärung" id="grünId${activeCardIndex}" onclick="toggleKugle(${activeCardIndex})">Ändern</div>`;
        // Blaue Kugel wieder hinzufügen, wenn aktiv
        document.getElementById('grünId' + activeCardIndex).classList.add('blauKugel');
        document.getElementById('erklerungAreaId').value = "";

        kartenDaten[activeCardIndex].ptext = text;
    }

    if (activeTextType === "kurz") {
        let text = document.getElementById('kurzAreaId').value.trim();
        if (!text) return alert("Bitte Text eingeben");

        document.getElementById('kurzTextId' + activeCardIndex).innerHTML =
            text +
            `<div class="verticalAendernClass" id="verticaleandernId${activeCardIndex}" onclick="twoToggleKugle(${activeCardIndex})">Ändern</div>`;
        document.getElementById('verticaleandernId' + activeCardIndex).classList.add('blauKugel');
        document.getElementById('kurzAreaId').value = "";

        kartenDaten[activeCardIndex].textVertical = text;
    }

    if (activeTextType === "pr") {
        let text = document.getElementById('prAreaId').value.trim();
        if (!text) return alert("Bitte Text eingeben");

        document.getElementById('minimalTextId' + activeCardIndex).innerHTML =
            text +
            `<div class="prüfAendernClass" id="prüfEandernId${activeCardIndex}" onclick="threeToggleKugle(${activeCardIndex})">Ändern</div>`;
        // Blaue Kugel wieder hinzufügen, wenn aktiv

        document.getElementById('prüfEandernId' + activeCardIndex).classList.add('blauKugel');
        document.getElementById('prAreaId').value = "";

        kartenDaten[activeCardIndex].textHorizontal = text;
    }
    saveToLocalStorage();
}

function löschenCard() {
    if (deletIndexWert === null) {
        alert('Bitte eine Karte auswählen');
        return;
    }
    kartenDaten.splice(deletIndexWert, 1);
    deletIndexWert = null;
    saveToLocalStorage()

    render()
}

function search() {
    // Holt den Wert aus dem Inputfeld und macht ihn kleinbuchstabig
    let searchTerm = document.getElementById("inputId").value.toLowerCase();
    // Wenn nichts eingegeben wurde, einfach abbrechen
    if (searchTerm.trim() === "") return;
    // Holt ALLE Elemente mit der Klasse .kartenClass = deine Themen-Karten
    const cards = document.querySelectorAll(".kartenClass");
    // Durchläuft jede Karte einzeln
    for (let card of cards) {
        // Holt den gesamten Textinhalt der Karte und macht ihn kleinbuchstabig
        let text = card.innerText.toLowerCase();
        // Prüft, ob der Text der Karte das Suchwort enthält
        if (text.includes(searchTerm)) {
            // Scrollt weich zu dieser Karte
            card.scrollIntoView({
                behavior: "smooth",
                block: "center" // 🟦 GENAUER TREFFER
            });
            // Fügt kurz eine Hervorhebung (blinkend) hinzu
            card.classList.add("highlight");
            // Entfernt das Highlight nach 0.8 Sekunden wieder
            setTimeout(() => card.classList.remove("highlight"), 2250);
            // Sobald ein Treffer gefunden wurde: Suche abbrechen
            return;
        }
    }
}

function addNeueCard() {
    // Neue Karte mit Standardwerten erstellen
    const neueKarte = {
        title: "Neues Thema",
        textVertical: "Hier steht der vertikale Text...",
        textHorizontal: "Hier steht der kurze Satz...",
        ptext: "Hier steht der ausführliche Text..."
    };
    // In das Array einfügen
    kartenDaten.push(neueKarte);
    // Im LocalStorage speichern
    saveToLocalStorage();
    // Die Anzeige neu rendern
    render();
}

function saveToLocalStorage() {
    localStorage.setItem("kartendaten", JSON.stringify(kartenDaten));
}

function loadFromLocalStorage() {
    const storedData = localStorage.getItem("kartendaten");
    if (!storedData) return;

    const parsedData = JSON.parse(storedData);

    // 🔴 Array leeren (aber NICHT neu zuweisen!)
    kartenDaten.length = 0;

    // 🟢 Daten sauber wieder einfügen
    parsedData.forEach(karte => {
        kartenDaten.push(karte);
    });
}




//localStorage.clear();