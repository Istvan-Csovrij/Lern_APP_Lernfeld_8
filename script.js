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
        "title": "UML (Unified Modeling Language)",
        "textVertical": "UML ist eine standardisierte grafische Sprache zur Modellierung, Planung und Dokumentation von Softwaresystemen.",
        "textHorizontal": "UML: grafische Modellierungssprache zur Beschreibung der Struktur und des Verhaltens von Softwaresystemen.",
        "ptext": "UML (Unified Modeling Language) ist eine standardisierte grafische Modellierungssprache, die verwendet wird, um Softwaresysteme zu visualisieren, zu entwerfen und zu dokumentieren. Sie hilft Entwicklern, komplexe Systeme zu verstehen, indem sie deren Struktur und Verhalten in Diagrammen darstellt. UML eignet sich besonders für objektorientierte Softwareentwicklung und verbessert die Kommunikation zwischen Entwicklern, Analysten und Stakeholdern."
    },
    {
        "title": "UML-Notation",
        "textVertical": "UML verwendet standardisierte Symbole zur Darstellung von Klassen, Attributen, Methoden und Beziehungen.",
        "textHorizontal": "Die UML-Notation definiert Symbole für Klassen, Sichtbarkeit und Beziehungen in Diagrammen.",
        "ptext": "Die UML-Notation besteht aus standardisierten grafischen Symbolen, die eine klare und einheitliche Darstellung von Softwaremodellen gewährleisten. Eine Klasse wird als Rechteck dargestellt, das in Name, Attribute und Methoden unterteilt ist. Die Sichtbarkeit wird durch Symbole wie public (+), private (-) und protected (#) angezeigt. Beziehungen wie Assoziation, Vererbung, Aggregation, Komposition und Abhängigkeit beschreiben, wie Klassen miteinander verbunden sind."
    },
    {
        "title": "UML-Diagrammtypen",
        "textVertical": "UML-Diagramme werden in Struktur- und Verhaltensdiagramme unterteilt.",
        "textHorizontal": "Zwei Hauptgruppen: Strukturdiagramme zeigen Architektur, Verhaltensdiagramme zeigen Prozesse.",
        "ptext": "UML definiert verschiedene Diagrammtypen, die in Strukturdiagramme und Verhaltensdiagramme unterteilt sind. Strukturdiagramme beschreiben die statische Architektur eines Systems, während Verhaltensdiagramme sich auf dynamische Prozesse, Interaktionen und Zustandsänderungen konzentrieren. Diese Trennung hilft Entwicklern, sowohl die Konstruktion als auch die Funktionalität von Softwaresystemen zu analysieren."
    },
    {
        "title": "Strukturdiagramme",
        "textVertical": "Strukturdiagramme beschreiben die statische Struktur und Komponenten eines Systems.",
        "textHorizontal": "Zeigen Klassen, Objekte, Komponenten und ihre Beziehungen.",
        "ptext": "Strukturdiagramme veranschaulichen, wie ein Softwaresystem aufgebaut ist. Sie repräsentieren Klassen, Objekte, Komponenten und Deployment-Umgebungen sowie die Beziehungen zwischen ihnen. Wichtige Strukturdiagramme sind Klassendiagramme, Objektdiagramme, Komponentendiagramme und Deployment-Diagramme. Sie sind entscheidend für das Verständnis der Systemarchitektur und des objektorientierten Designs."
    },
    {
        "title": "Klassendiagramm",
        "textVertical": "Klassendiagramme zeigen Klassen, Attribute, Methoden und Beziehungen.",
        "textHorizontal": "Wichtigstes UML-Diagramm für objektorientierte Programmierung.",
        "ptext": "Das Klassendiagramm ist das wichtigste UML-Diagramm in der objektorientierten Softwareentwicklung. Es beschreibt Klassen mit ihren Attributen und Methoden und zeigt Beziehungen wie Vererbung, Assoziation, Aggregation und Komposition. Klassendiagramme dienen als Vorlage für die Implementierung von Softwaresystemen und sind besonders prüfungsrelevant."
    },
    {
        "title": "Objektdiagramm",
        "textVertical": "Objektdiagramme zeigen konkrete Instanzen von Klassen zu einem bestimmten Zeitpunkt.",
        "textHorizontal": "Momentaufnahme realer Objekte anstelle von Klassenvorlagen.",
        "ptext": "Ein Objektdiagramm stellt einen Schnappschuss eines Systems zu einem bestimmten Zeitpunkt dar. Es zeigt konkrete Objekte (Instanzen von Klassen) mit ihren Attributwerten. Objektdiagramme helfen, besser zu verstehen, wie Klassendiagramme in der Praxis angewendet werden und wie Objekte zur Laufzeit interagieren."
    },
    {
        "title": "Komponentendiagramm",
        "textVertical": "Komponentendiagramme modellieren Softwarekomponenten und deren Abhängigkeiten.",
        "textHorizontal": "Zeigen Module, Pakete und Schnittstellen eines Systems.",
        "ptext": "Komponentendiagramme beschreiben die hochrangige Organisation eines Softwaresystems. Sie zeigen, wie Softwarekomponenten, Module oder Pakete strukturiert sind und wie sie voneinander abhängen. Dieser Diagrammtyp ist besonders nützlich für große Systeme und geschichtete Architekturen."
    },
    {
        "title": "Deployment-Diagramm",
        "textVertical": "Deployment-Diagramme zeigen Hardware- und Laufzeitumgebungen.",
        "textHorizontal": "Beschreiben, wo und wie Softwarekomponenten bereitgestellt werden.",
        "ptext": "Ein Deployment-Diagramm stellt die physische Verteilung eines Softwaresystems dar. Es zeigt Hardwareknoten wie Server, Clients oder Geräte und wie Softwarekomponenten auf diesen bereitgestellt werden. Deployment-Diagramme sind wichtig, um die Systeminfrastruktur und Client-Server-Architekturen zu verstehen."
    },
    {
        "title": "Verhaltensdiagramme",
        "textVertical": "Verhaltensdiagramme beschreiben dynamische Prozesse und Interaktionen.",
        "textHorizontal": "Zeigen Arbeitsabläufe, Kommunikation und Zustandsänderungen.",
        "ptext": "Verhaltensdiagramme konzentrieren sich darauf, wie ein System während der Ausführung funktioniert. Sie modellieren Arbeitsabläufe, Interaktionen zwischen Objekten und Zustandsänderungen. Diese Diagramme helfen Entwicklern, Systemlogik, Kontrollfluss und Benutzerinteraktionen zu verstehen."
    },
    {
        "title": "Use-Case-Diagramm",
        "textVertical": "Use-Case-Diagramme zeigen Systemfunktionen und Benutzerinteraktionen.",
        "textHorizontal": "Beschreiben, was ein System tut und wer es benutzt.",
        "ptext": "Use-Case-Diagramme stellen die funktionalen Anforderungen eines Systems dar. Sie zeigen Akteure (Benutzer oder externe Systeme) und Anwendungsfälle, die die Systemfunktionalität beschreiben. Use-Case-Diagramme sind entscheidend für die Anforderungsanalyse und die Kommunikation mit nicht-technischen Stakeholdern."
    },
    {
        "title": "Sequenzdiagramm",
        "textVertical": "Sequenzdiagramme zeigen Nachrichtenfluss über die Zeit.",
        "textHorizontal": "Beschreiben Objektinteraktionen in chronologischer Reihenfolge.",
        "ptext": "Sequenzdiagramme veranschaulichen, wie Objekte durch Nachrichtenaustausch in einer bestimmten Reihenfolge interagieren. Die Zeit verläuft von oben nach unten, was die Verständlichkeit von Prozessabläufen und Methodenaufrufen erleichtert. Sie sind besonders nützlich zur Analyse und Gestaltung komplexer Interaktionen."
    },
    {
        "title": "Aktivitätsdiagramm",
        "textVertical": "Aktivitätsdiagramme modellieren Arbeitsabläufe und Prozesslogik.",
        "textHorizontal": "Ähnlich wie Flussdiagramme für Geschäfts- und Systemprozesse.",
        "ptext": "Ein Aktivitätsdiagramm stellt den Ablauf von Aktivitäten innerhalb eines Systems dar. Es ähnelt einem Flussdiagramm und wird oft verwendet, um Geschäftsprozesse, Algorithmen oder Benutzerabläufe zu modellieren. Aktivitätsdiagramme helfen, Entscheidungspunkte, parallele Prozesse und Prozesssequenzen zu identifizieren."
    },
    {
        "title": "Zustandsdiagramm",
        "textVertical": "Zustandsdiagramme zeigen Objektzustände und Übergänge.",
        "textHorizontal": "Modellieren Lebenszyklus und Verhalten basierend auf Zuständen.",
        "ptext": "Zustandsdiagramme, auch Zustandsautomaten genannt, beschreiben die verschiedenen Zustände, in denen sich ein Objekt befinden kann, und die Übergänge zwischen diesen Zuständen. Sie sind besonders nützlich für Systeme mit klar definierten Zuständen, wie z. B. Auftragsbearbeitung, Workflows oder Steuerungssysteme."
    },
    {
        "title": "Paketdiagramm",
        "textVertical": "Paketdiagramme organisieren Modellelemente in Paketen.",
        "textHorizontal": "Zeigen Paketstruktur und Abhängigkeiten.",
        "ptext": "Ein Paketdiagramm gruppiert zusammengehörige UML-Elemente in Paketen und zeigt Abhängigkeiten zwischen ihnen. Es hilft, große Systeme zu strukturieren, indem Klassen, Komponenten oder andere Elemente in logische Einheiten organisiert werden. Paketdiagramme verbessern die Übersichtlichkeit und Wartbarkeit komplexer Softwareprojekte."
    },
    {
        "title": "Kompositstrukturdiagramm",
        "textVertical": "Kompositstrukturdiagramme zeigen die interne Struktur von Klassen oder Komponenten.",
        "textHorizontal": "Beschreiben interne Teile und Zusammenarbeiten.",
        "ptext": "Kompositstrukturdiagramme beschreiben die interne Struktur eines Klassifizierers wie einer Klasse oder Komponente. Sie zeigen Teile, Ports und deren Beziehungen, wobei der Fokus auf interner Zusammenarbeit liegt. Dieses Diagramm ist nützlich, um komplexe interne Strukturen von Klassen und Komponenten zu modellieren."
    },
    {
        "title": "Interaktionsübersichtsdiagramm",
        "textVertical": "Interaktionsübersichtsdiagramme kombinieren Aktivitäts- und Interaktionsdiagramme.",
        "textHorizontal": "Zeigen Kontrollfluss zwischen Interaktionen.",
        "ptext": "Ein Interaktionsübersichtsdiagramm bietet eine hochrangige Ansicht von Interaktionen, indem es Elemente von Aktivitäts- und Interaktionsdiagrammen kombiniert. Es zeigt, wie verschiedene Interaktionen zusammenhängen und in welcher Reihenfolge sie auftreten, was für komplexe Arbeitsabläufe nützlich ist."
    },
    {
        "title": "Timing-Diagramm",
        "textVertical": "Timing-Diagramme zeigen Zustandsänderungen über die Zeit.",
        "textHorizontal": "Fokussieren auf Zeitbeschränkungen und Zustandsdauer.",
        "ptext": "Timing-Diagramme veranschaulichen, wie Zustände oder Werte von Objekten sich über die Zeit ändern. Sie sind besonders nützlich in Echtzeit- und eingebetteten Systemen, in denen Zeitbeschränkungen kritisch sind. Dieses Diagramm betont das zeitliche Verhalten von Systemkomponenten."
    },
    {
        "title": "Kommunikationsdiagramm",
        "textVertical": "Kommunikationsdiagramme zeigen Objektinteraktionen und Nachrichtenverbindungen.",
        "textHorizontal": "Fokus auf Objektbeziehungen und Nachrichtenaustausch.",
        "ptext": "Kommunikationsdiagramme beschreiben Interaktionen zwischen Objekten, wobei die Beziehungen und der Nachrichtenaustausch betont werden. Im Gegensatz zu Sequenzdiagrammen liegt der Fokus weniger auf der zeitlichen Abfolge und mehr auf der Kommunikationsstruktur zwischen Objekten."
    },
    {
        "title": "Interaktionsdiagramme",
        "textVertical": "Interaktionsdiagramme beschreiben die Kommunikation zwischen Objekten.",
        "textHorizontal": "Beinhaltet Sequenz-, Kommunikations-, Timing- und Interaktionsübersichtsdiagramme.",
        "ptext": "Interaktionsdiagramme sind eine Untergruppe der UML-Verhaltensdiagramme, die die Kommunikation zwischen Objekten modellieren. Sie umfassen Sequenzdiagramme, Kommunikationsdiagramme, Timing-Diagramme und Interaktionsübersichtsdiagramme. Diese Diagramme werden verwendet, um Nachrichtenflüsse und Interaktionen in einem System zu analysieren."
    },
    {
        "title": "Generalisierung",
        "textVertical": "Generalisierung stellt Vererbung zwischen Klassen dar.",
        "textHorizontal": "Is-a-Beziehung: Unterklassen erben von einer Oberklasse.",
        "ptext": "Generalisierung in UML beschreibt eine Vererbungsbeziehung, bei der eine spezialisierte Klasse (Unterklasse) Attribute und Methoden einer allgemeineren Klasse (Oberklasse) erbt. Sie stellt eine 'Is-a'-Beziehung dar und wird durch eine durchgezogene Linie mit einem hohlen Dreieck gezeigt, das auf die Oberklasse zeigt. Generalisierung ist ein Kernkonzept des objektorientierten Designs und entspricht direkt der Vererbung in Programmiersprachen wie Java."
    },
    {
        "title": "Include-Beziehung",
        "textVertical": "Include stellt die verpflichtende Wiederverwendung eines Use Cases dar.",
        "textHorizontal": "Eingeschlossene Use Cases werden immer ausgeführt.",
        "ptext": "Die «include»-Beziehung wird in Use-Case-Diagrammen verwendet, um zu zeigen, dass ein Use Case immer das Verhalten eines anderen Use Cases einschließt. Der eingeschlossene Use Case ist obligatorisch und wird jedes Mal ausgeführt, wenn der Basis-Use Case läuft. Diese Beziehung hilft, Wiederholungen zu vermeiden und die Wiederverwendbarkeit gemeinsamer Funktionalität zu verbessern."
    },
    {
        "title": "Extend-Beziehung",
        "textVertical": "Extend stellt optionales Verhalten in Use-Case-Diagrammen dar.",
        "textHorizontal": "Erweiterte Use Cases werden nur unter bestimmten Bedingungen ausgeführt.",
        "ptext": "Die «extend»-Beziehung wird in Use-Case-Diagrammen verwendet, um optionales oder bedingtes Verhalten zu modellieren. Ein erweiternder Use Case fügt einem Basis-Use Case zusätzliche Funktionalität nur hinzu, wenn bestimmte Bedingungen erfüllt sind. Dies ermöglicht eine flexible und modulare Modellierung des Systemverhaltens."
    },
    {
        "title": "Zugriffsmodifikator protected",
        "textVertical": "Schutzebene zwischen private und public.",
        "textHorizontal": "Protected erlaubt Zugriff innerhalb der Klasse und durch Unterklassen, aber nicht von außen.",
        "ptext": "In Java steuert der Zugriffsmodifikator 'protected', welche Teile einer Klasse für andere Klassen zugänglich sind. Er erlaubt den Zugriff innerhalb derselben Klasse, in Unterklassen und innerhalb desselben Pakets, während der Zugriff von außen verhindert wird. In einer App mit ArrayLists von Ferienhäusern und Reservierungen kann 'protected' beispielsweise genutzt werden, um Attribute wie 'buchbar' in der Klasse Ferienhaus für Unterklassen zugänglich zu machen, ohne sie vollständig öffentlich zu machen. So kann eine Unterklasse wie PremiumFerienhaus besondere Regeln implementieren, während der Rest der App nicht direkt auf die Attribute zugreift."
    },
    {
        "title": "Aggregation",
        "textVertical": "Teil-Ganzes-Beziehung zwischen Objekten.",
        "textHorizontal": "Ein Objekt enthält ein anderes, aber das enthaltene Objekt kann unabhängig existieren.",
        "ptext": "Aggregation beschreibt in der UML eine 'Teil-Ganzes'-Beziehung zwischen zwei Klassen. Dabei besitzt ein Objekt (z. B. ein Ferienhaus) Referenzen auf andere Objekte (z. B. mehrere Zimmer), aber die enthaltenen Objekte können auch unabhängig existieren. In einer App mit ArrayLists könnte ein Ferienhaus-Objekt eine Liste von Zimmer-Objekten aggregieren. Wird das Ferienhaus gelöscht, können die Zimmer weiterhin bestehen oder von anderen Häusern verwendet werden, im Gegensatz zur Komposition, bei der die Lebenszeit der Teile strikt an das Ganze gebunden ist."
    },
    {
        "title": "Komposition",
        "textVertical": "Starke Teil-Ganzes-Beziehung zwischen Objekten.",
        "textHorizontal": "Ein Objekt enthält ein anderes, das ohne das Ganze nicht existieren kann.",
        "ptext": "Komposition beschreibt in der UML eine besonders enge „Teil-Ganzes“-Beziehung zwischen zwei Klassen. Das enthaltene Objekt (z. B. ein Zimmer) kann nicht unabhängig vom übergeordneten Objekt (z. B. Ferienhaus) existieren. Wird das ganze Objekt gelöscht, werden auch alle enthaltenen Objekte gelöscht. In einer App mit ArrayLists könnte ein Ferienhaus-Objekt eine Liste von Zimmer-Objekten enthalten. Wenn das Ferienhaus gelöscht wird, werden die Zimmer automatisch mitgelöscht. Komposition wird in UML durch eine ausgefüllte Raute an der Beziehung zum Ganzen dargestellt."
    },
    {
        "title": "Interface",
        "textVertical": "Definiert Methoden, die eine Klasse implementieren muss.",
        "textHorizontal": "Interface legt einen Vertrag fest, den Klassen erfüllen müssen.",
        "ptext": "Ein Interface in der UML und in Programmiersprachen wie Java beschreibt eine Sammlung von Methoden ohne Implementierung, die von einer Klasse übernommen werden müssen. Es dient als Vertrag, um sicherzustellen, dass bestimmte Funktionen bereitgestellt werden. Interfaces ermöglichen Mehrfachvererbung von Fähigkeiten und fördern lose Kopplung und Modularität. In einer App mit ArrayLists könnten verschiedene Klassen dasselbe Interface implementieren, z. B. ein Interface `Reservierbar`, das Methoden wie `reservieren()` und `stornieren()` vorgibt."
    },
    {
        "title": "Interface",
        "textVertical": "Schnittstelle für Klassen.",
        "textHorizontal": "Definiert Methoden, die implementierende Klassen bereitstellen müssen.",
        "ptext": "Ein Interface legt nur die Signaturen von Methoden fest, ohne deren Implementierung. Klassen, die das Interface implementieren, müssen alle Methoden definieren. Interfaces ermöglichen lose Kopplung und flexible Erweiterungen, z. B. kann ein `ZahlungsService`-Interface von verschiedenen Klassen wie `PayPal` oder `Kreditkarte` implementiert werden."
    },
    {
        "title": "Klassendiagramm",
        "textVertical": "Zeigt Klassen, Attribute, Methoden und Beziehungen.",
        "textHorizontal": "Statische Struktur eines Systems wird dargestellt.",
        "ptext": "Ein Klassendiagramm in UML visualisiert die Struktur eines Systems durch Klassen, deren Attribute und Methoden sowie die Beziehungen zwischen ihnen, wie Vererbung, Aggregation oder Komposition. In einer App könnten z. B. `Kunde`, `Ferienhaus` und `Reservierungsauftrag` mit ihren Verbindungen dargestellt werden."
    },
    {
    title: "Array",
    textVertical: "An array stores multiple elements of the same type in a single data structure.",
    textHorizontal: "Ordered collection of elements accessed by index.",
    ptext: "An array is a data structure that holds a fixed number of elements of the same type, stored in contiguous memory locations. Each element can be accessed directly via its index, starting at 0. Arrays are widely used for efficient storage, iteration, and manipulation of data. Example operations include initializing, reading, writing, and looping through the array elements."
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