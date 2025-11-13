// Dati par dalībniekiem: vārds -> [augums, dzimums, matu krāsa]
const dict = {

    "Nikola Sitko": ["1,70m", "sieviete","blondīne" ],
    "Tīna Paula Birkena": ["1,60m", "sieviete","blondīne"],
    "Nikola Gasperoviča": ["1,75m", "sieviete","brunete" ] 
}
// Ievieto datus HTML režģī
function insert_details(dict) {
    const details = document.getElementById("details"); // Atrod HTML elementu ar id="details", kur ievietosim datus
    let cell; // Tukšs mainīgais, lai tur veidotu šūnas
    
    for (const [key, value] of Object.entries(dict)) { // Paņem katra cilvēka vārdu un datus
        cell = document.createElement("div"); // Izveido jaunu "šūnu" HTML blokā
        cell.textContent = key; // Ievieto cilvēka vārdu
        cell.style.textAlign = "center"; // Centrē tekstu
        details.appendChild(cell); // Pievieno šūnu HTML režģim

        for (const element of value) { // Katram datu elementam (augums, dzimums, matu krāsa)
            cell = document.createElement("div"); // Jauna šūna katram datam
            cell.textContent = element; // Ievieto datu vērtību
            cell.style.textAlign = "center"; // Centrē tekstu
            details.appendChild(cell); // Pievieno šūnu HTML režģim
        }
        
    }
}
// Nolasa CSV failu un pārveido tekstā
async function parseCSV(file) {
    const response = await fetch(file); // Lejupielādē failu no servera
    return await response.text() // Atgriež faila saturu kā tekstu
}

// Ielādē Chart1 (line chart) no CSV
function load_chart1(type, file, placeholder) {
    const chart = document.getElementById(placeholder); // Atrod HTML kanvas elementu diagrammai

    parseCSV(file).then(text => { // Nolasa CSV saturu
        const rows = text.trim().split('\n').map(row => row.split(',')); // Sadala tekstu rindās un kolonnās
        const labels = rows[0].slice(1).map(label => Number(label.replace(/[^0-9]/g, ''))); // Paņem gadus no galvenes un pārvērš skaitļos
        const data = rows[1].slice(1); // Paņem datus (meža platību) no otrās rindas
// Izveido jaunu Chart.js diagrammu
        new Chart(chart, {
            type: type, // Diagrammas veids 'line'
            data: {
                labels: labels, // X ass dati
                datasets: [{
                    label: 'Meža zeme', // Nosaukums diagrammas datiem
                    data: data, // Y ass dati
                    borderWidth: 1,  // Līnijas biezums
                }]
            }
        });
    });
}
// Ielādē Chart2 (pie chart) no CSV
function load_chart2(type, file, placeholder) {
    const chart = document.getElementById(placeholder); // Atrod HTML kanvas elementu diagrammai

    parseCSV(file).then(text => { // Nolasa CSV saturu
        const rows = text.trim().split('\n').map(row => row.split(';')); // Sadala tekstu rindās un kolonnās
        const labels = rows.map(rows => rows[12]).slice(1); // Paņem valstu nosaukumus
        const data = rows.map(rows => rows[13].replace("n.n.", 0)).slice(1); // Paņem datus, nezināmos aizstāj ar 0
// Izveido jaunu Chart.js diagrammu
        new Chart(chart, {
            type: type, // Diagrammas veids 'pie'
            data: {
                labels: labels, // X ass dati
                datasets: [{
                    label: 'skaits', // Nosaukums diagrammas datiem
                    data: data, // Y ass dati
                    borderWidth: 1, // Līnijas biezums
                }]
            }
        });
    });
}
// Ielādē Chart3 (bar chart) no CSV
function load_chart3(type, file, placeholder) {
    const chart = document.getElementById(placeholder); // Atrod HTML kanvas elementu diagrammai
    let stats = {} // Sagatavo objektu lielākās vērtības glabāšanai

    parseCSV(file).then(text => { // Nolasa CSV saturu
        let rows = text.trim().split('\n').map(row => row.split(',')); // Sadala tekstu rindās un kolonnās
        rows = rows.slice(1) // Izlaiž galvenes rindu
        // Pāriet cauri katrai rindai un meklē lielākās vērtības 2013. gadam
        rows.forEach(row => {
            if (row[6] == 2013) {
                let [key, value] = [row[5], Number(row[7])];
                if (value > (stats[key] || 0)) { // Saglabā tikai lielāko vērtību
                    stats[key] = value;
                    console.log(value)
                }
                
            }
        })

        let labels = Object.keys(stats) // Nosaukumi
        let data = Object.values(stats) // Vērtības
// Izveido jaunu Chart.js diagrammu
        new Chart(chart, {
            type: type, // Diagrammas veids 'bar'
            data: {
                labels: labels, // X ass dati
                datasets: [{
                    label: 'Sēņu skaits',// Nosaukums diagrammas datiem
                    data: data, // Y ass dati
                    borderWidth: 1, // Līnijas biezums
                }]
            },
            options: {
                responsive: true, // Diagramma pielāgojas ekrānam
                indexAxis: 'y', // Horizontālā joslu diagramma
                aspectRatio: 1/0.8, // Attiecība
                scales: {
                    x: {
                        beginAtZero: true, // X ass sākas no 0
                    }
                }
            }
        });
    });
}
// Izsauc funkcijas, lai ielādētu diagrammas un tabulu
load_chart1('line', 'MEM010_20251029-173624.csv', "Chart1") // Līniju diagramma meža zemes datiem
load_chart2('pie', 'Pilze.csv', "Chart2") // Sektoru diagramma sēņu skaitam
load_chart3('bar', 'estat_ef_pomengmo_en.csv', "Chart3") // Joslu diagramma sēņu skaitam 2013.gadā
insert_details(dict); // Ievieto cilvēku datus HTML režģī