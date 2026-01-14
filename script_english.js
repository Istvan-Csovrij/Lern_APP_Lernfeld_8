const STORAGE_KEY = "kartendaten_en";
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
    },
    {
        title: "UML (Unified Modeling Language)",
        textVertical: "UML is a standardized graphical language for modeling, planning, and documenting software systems.",
        textHorizontal: "UML: graphical modeling language to describe structure and behavior of software systems.",
        ptext: "UML (Unified Modeling Language) is a standardized graphical modeling language used to visualize, design, and document software systems. It helps developers understand complex systems by representing their structure and behavior in diagrams. UML is especially suitable for object-oriented software development and improves communication between developers, analysts, and stakeholders."
    },
    {
        title: "UML Notation",
        textVertical: "UML uses standardized symbols to represent classes, attributes, methods, and relationships.",
        textHorizontal: "UML notation defines symbols for classes, visibility, and relationships in diagrams.",
        ptext: "UML notation consists of standardized graphical symbols that ensure a clear and uniform representation of software models. A class is shown as a rectangle divided into name, attributes, and methods. Visibility is indicated using symbols such as public (+), private (-), and protected (#). Relationships like association, inheritance, aggregation, composition, and dependency describe how classes are connected."
    },
    {
        title: "UML Diagram Types",
        textVertical: "UML diagrams are divided into structure and behavior diagrams.",
        textHorizontal: "Two main groups: structure diagrams show architecture, behavior diagrams show processes.",
        ptext: "UML defines different diagram types that are grouped into structure diagrams and behavior diagrams. Structure diagrams describe the static architecture of a system, while behavior diagrams focus on dynamic processes, interactions, and state changes. This separation helps developers analyze both the construction and the functionality of software systems."
    },
    {
        title: "Structure Diagrams",
        textVertical: "Structure diagrams describe the static structure and components of a system.",
        textHorizontal: "Show classes, objects, components, and their relationships.",
        ptext: "Structure diagrams illustrate how a software system is built. They represent classes, objects, components, and deployment environments, as well as the relationships between them. Important structure diagrams include class diagrams, object diagrams, component diagrams, and deployment diagrams. They are essential for understanding system architecture and object-oriented design."
    },
    {
        title: "Class Diagram",
        textVertical: "Class diagrams show classes, attributes, methods, and relationships.",
        textHorizontal: "Most important UML diagram for object-oriented programming.",
        ptext: "The class diagram is the most important UML diagram in object-oriented software development. It describes classes with their attributes and methods and shows relationships such as inheritance, association, aggregation, and composition. Class diagrams serve as the blueprint for implementing software systems and are highly relevant for exams."
    },
    {
        title: "Object Diagram",
        textVertical: "Object diagrams show concrete instances of classes at a specific moment.",
        textHorizontal: "Snapshot of real objects instead of class blueprints.",
        ptext: "An object diagram represents a snapshot of a system at a specific point in time. It shows concrete objects (instances of classes) with their attribute values. Object diagrams help to better understand how class diagrams are applied in practice and how objects interact during runtime."
    },
    {
        title: "Component Diagram",
        textVertical: "Component diagrams model software components and their dependencies.",
        textHorizontal: "Show modules, packages, and interfaces of a system.",
        ptext: "Component diagrams describe the high-level organization of a software system. They show how software components, modules, or packages are structured and how they depend on each other. This diagram type is especially useful for large systems and layered architectures."
    },
    {
        title: "Deployment Diagram",
        textVertical: "Deployment diagrams show hardware and runtime environments.",
        textHorizontal: "Describe where and how software components are deployed.",
        ptext: "A deployment diagram illustrates the physical distribution of a software system. It shows hardware nodes such as servers, clients, or devices and how software components are deployed on them. Deployment diagrams are important for understanding system infrastructure and client-server architectures."
    },
    {
        title: "Behavior Diagrams",
        textVertical: "Behavior diagrams describe dynamic processes and interactions.",
        textHorizontal: "Show workflows, communication, and state changes.",
        ptext: "Behavior diagrams focus on how a system behaves during execution. They model workflows, interactions between objects, and state changes. These diagrams help developers understand system logic, control flow, and user interactions."
    },
    {
        title: "Use Case Diagram",
        textVertical: "Use case diagrams show system functions and user interactions.",
        textHorizontal: "Describe what a system does and who uses it.",
        ptext: "Use case diagrams represent the functional requirements of a system. They show actors (users or external systems) and use cases that describe system functionality. Use case diagrams are essential for requirement analysis and communication with non-technical stakeholders."
    },
    {
        title: "Sequence Diagram",
        textVertical: "Sequence diagrams show message flow over time.",
        textHorizontal: "Describe object interactions in chronological order.",
        ptext: "Sequence diagrams illustrate how objects interact by exchanging messages in a specific order. Time flows from top to bottom, making it easy to understand process sequences and method calls. They are particularly useful for analyzing and designing complex interactions."
    },
    {
        title: "Activity Diagram",
        textVertical: "Activity diagrams model workflows and process logic.",
        textHorizontal: "Similar to flowcharts for business and system processes.",
        ptext: "An activity diagram represents the flow of activities within a system. It is similar to a flowchart and is often used to model business processes, algorithms, or user workflows. Activity diagrams help identify decision points, parallel processes, and process sequences."
    },
    {
        title: "State Diagram",
        textVertical: "State diagrams show object states and transitions.",
        textHorizontal: "Model lifecycle and behavior based on states.",
        ptext: "State diagrams, also called state machine diagrams, describe the different states an object can be in and the transitions between them. They are especially useful for modeling systems with well-defined states, such as order processing, workflows, or control systems."
    },
    {
        title: "Package Diagram",
        textVertical: "Package diagrams organize model elements into packages.",
        textHorizontal: "Show package structure and dependencies.",
        ptext: "A package diagram groups related UML elements into packages and shows dependencies between them. It helps structure large systems by organizing classes, components, or other elements into logical units. Package diagrams improve clarity and maintainability in complex software projects."
    },
    {
        title: "Composite Structure Diagram",
        textVertical: "Composite structure diagrams show internal structure of classes or components.",
        textHorizontal: "Describe internal parts and collaborations.",
        ptext: "Composite structure diagrams describe the internal structure of a classifier such as a class or component. They show parts, ports, and their relationships, focusing on how elements collaborate internally. This diagram is useful for modeling complex class internals and component architectures."
    },
    {
        title: "Interaction Overview Diagram",
        textVertical: "Interaction overview diagrams combine activity and interaction diagrams.",
        textHorizontal: "Show control flow between interactions.",
        ptext: "An interaction overview diagram provides a high-level view of interactions by combining elements of activity diagrams and interaction diagrams. It shows how different interactions relate to each other and in which order they occur, making it useful for complex workflows."
    },
    {
        title: "Timing Diagram",
        textVertical: "Timing diagrams show state changes over time.",
        textHorizontal: "Focus on time constraints and state durations.",
        ptext: "Timing diagrams illustrate how states or values of objects change over time. They are especially useful in real-time and embedded systems where timing constraints are critical. This diagram emphasizes the temporal behavior of system components."
    },
    {
        title: "Communication Diagram",
        textVertical: "Communication diagrams show object interactions and message links.",
        textHorizontal: "Focus on object relationships and message exchange.",
        ptext: "Communication diagrams describe interactions between objects by emphasizing their relationships and message exchanges. Unlike sequence diagrams, they focus less on time order and more on the communication structure between objects."
    },
    {
        title: "Interaction Diagrams",
        textVertical: "Interaction diagrams describe communication between objects.",
        textHorizontal: "Include sequence, communication, timing, and interaction overview diagrams.",
        ptext: "Interaction diagrams are a subgroup of UML behavior diagrams that model communication between objects. They include sequence diagrams, communication diagrams, timing diagrams, and interaction overview diagrams. These diagrams are used to analyze message flow and interactions in a system."
    },
    {
        title: "Generalization",
        textVertical: "Generalization represents inheritance between classes.",
        textHorizontal: "Is-a relationship: subclasses inherit from a superclass.",
        ptext: "Generalization in UML describes an inheritance relationship where a specialized class (subclass) inherits attributes and methods from a more general class (superclass). It represents an 'is-a' relationship and is shown with a solid line and a hollow triangle pointing to the superclass. Generalization is a core concept of object-oriented design and directly corresponds to inheritance in programming languages like Java."
    },
    {
        title: "Include Relationship",
        textVertical: "Include represents mandatory reuse of a use case.",
        textHorizontal: "Included use cases are always executed.",
        ptext: "The «include» relationship is used in use case diagrams to show that one use case always includes the behavior of another use case. The included use case is mandatory and is executed every time the base use case runs. This relationship helps avoid duplication and improves reuse of common functionality."
    },
    {
        title: "Extend Relationship",
        textVertical: "Extend represents optional behavior in use case diagrams.",
        textHorizontal: "Extended use cases run only under certain conditions.",
        ptext: "The «extend» relationship is used in use case diagrams to model optional or conditional behavior. An extending use case adds additional functionality to a base use case only when specific conditions are met. This allows flexible and modular modeling of system behavior."
    },
    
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

function toggleTitle(index) {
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

function saveToLocalStorage() { localStorage.setItem(STORAGE_KEY, JSON.stringify(kartenDaten)); }

function loadFromLocalStorage() {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (!storedData) return;
    const parsedData = JSON.parse(storedData);
    kartenDaten.length = 0;
    parsedData.forEach(karte => kartenDaten.push(karte));
}




localStorage.clear();