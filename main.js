


const dict = {

    "Nikola Sitko": ["1,70m", "sieviete","blondīne" ],
    "Tīna Paula Birkena": ["1,60m", "sieviete","blondīne"]
}


function insert_details(dict) {
    const details = document.getElementById("details");
    let cell;
    
    for (const [key, value] of Object.entries(dict)) {
        cell = document.createElement("div");
        cell.textContent = key;
        cell.style.textAlign = "center";
        details.appendChild(cell);
        for (const element of value) {
            cell = document.createElement("div");
            cell.textContent = element;
            cell.style.textAlign = "center";
            details.appendChild(cell);
        }
        
    }
}

async function parseCSV(file) {
    const response = await fetch(file);
    return await response.text()
}


function load_chart1(type, file, placeholder) {
    const chart = document.getElementById(placeholder);

    parseCSV(file).then(text => {
        const rows = text.trim().split('\n').map(row => row.split(','));
        const labels = rows[0].slice(1).map(label => Number(label.replace(/[^0-9]/g, '')));
        const data = rows[1].slice(1);

        new Chart(chart, {
            type: type,
            data: {
                labels: labels,
                datasets: [{
                    label: 'Meža zeme',
                    data: data,
                    borderWidth: 1,
                }]
            }
        });
    });
}

function load_chart2(type, file, placeholder) {
    const chart = document.getElementById(placeholder);

    parseCSV(file).then(text => {
        const rows = text.trim().split('\n').map(row => row.split(';'));
        const labels = rows.map(rows => rows[12]).slice(1);
        const data = rows.map(rows => rows[13].replace("n.n.", 0)).slice(1);

        new Chart(chart, {
            type: type,
            data: {
                labels: labels,
                datasets: [{
                    label: 'skaits',
                    data: data,
                    borderWidth: 1,
                }]
            }
        });
    });
}

function load_chart3(type, file, placeholder) {
    const chart = document.getElementById(placeholder);
    let stats = {}

    parseCSV(file).then(text => {
        let rows = text.trim().split('\n').map(row => row.split(','));
        rows = rows.slice(1)
        
        rows.forEach(row => {
            if (row[6] == 2013) {
                let [key, value] = [row[5], Number(row[7])];
                if (value > (stats[key] || 0)) {
                    stats[key] = value;
                    console.log(value)
                }
                
            }
        })

        let labels = Object.keys(stats)
        let data = Object.values(stats)

        new Chart(chart, {
            type: type,
            data: {
                labels: labels,
                datasets: [{
                    label: 'Sēņu skaits',
                    data: data,
                    borderWidth: 1,
                }]
            },
            options: {
                responsive: true,
                indexAxis: 'y',
                aspectRatio: 1/0.8,
                scales: {
                    x: {
                        beginAtZero: true,
                    }
                }
            }
        });
    });
}

load_chart1('line', 'MEM010_20251029-173624.csv', "Chart1")
load_chart2('pie', 'Pilze.csv', "Chart2")
load_chart3('bar', 'estat_ef_pomengmo_en.csv', "Chart3")
insert_details(dict);

