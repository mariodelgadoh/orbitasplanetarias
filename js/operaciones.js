// Event listeners para los botones y el cambio en el número de planetas
document.getElementById('infoButton').addEventListener('click', showMeanAnomalyInfo);
document.getElementById('eccentricityButton').addEventListener('click', showEccentricityInfo);
document.getElementById('enterDataButton').addEventListener('click', enterData);
document.getElementById('sumButton').addEventListener('click', calculateEccentricAnomaly);
document.getElementById('clearButton').addEventListener('click', clearForm);

document.getElementById('numPlanets').addEventListener('change', function() {
    // Verificar si el número de planetas está dentro del rango permitido (1-9)
    if (this.value < 1 || this.value > 9) {
        alert('El número de planetas debe estar entre 1 y 9.');
        this.value = 1; // Restablecer a 1 si se ingresa un valor fuera del rango
    }
    addPlanetFields(); // Agregar campos de entrada para los planetas
});

// Llama a la función enterData cuando el documento se carga inicialmente
document.addEventListener("DOMContentLoaded", function() {
    enterData();
    addPlanetFields(); // Agregar campos de entrada cuando el documento se carga inicialmente
});

// Función para agregar campos de entrada para los planetas según el número seleccionado
function addPlanetFields() {
    const numPlanets = document.getElementById('numPlanets').value;
    const planetDataDiv = document.getElementById('planetData');
    planetDataDiv.innerHTML = ''; // Limpiar los campos existentes antes de agregar nuevos

    // Crear campos de entrada para cada planeta
    for (let i = 1; i <= numPlanets; i++) {
        const planetFieldset = document.createElement('fieldset');
        const legend = document.createElement('legend');
        legend.textContent = `Planeta ${i}`;
        planetFieldset.appendChild(legend);

        // Campo de entrada para Anomalía Media (M)
        const meanAnomalyLabel = document.createElement('label');
        meanAnomalyLabel.textContent = 'Anomalía Media (M) en km²:';
        const meanAnomalyInput = document.createElement('input');
        meanAnomalyInput.type = 'text';
        meanAnomalyInput.id = `meanAnomaly${i}`;
        planetFieldset.appendChild(meanAnomalyLabel);
        planetFieldset.appendChild(meanAnomalyInput);

        // Campo de entrada para Excentricidad (e)
        const eccentricityLabel = document.createElement('label');
        eccentricityLabel.textContent = ' Excentricidad (e) en km²:';
        const eccentricityInput = document.createElement('input');
        eccentricityInput.type = 'text';
        eccentricityInput.id = `eccentricity${i}`; 
        planetFieldset.appendChild(eccentricityLabel);
        planetFieldset.appendChild(eccentricityInput);

        planetDataDiv.appendChild(planetFieldset); // Agregar el conjunto de campos al contenedor
    }
}

// Función para calcular el planeta más cercano a los valores ingresados por el usuario
function calculateClosestPlanet(meanAnomaly, eccentricity) {
    // Tabla de datos de los planetas
    const planetData = [
        { name: 'Mercurio', meanAnomaly: 0.39, eccentricity: 0.206 },
        { name: 'Venus', meanAnomaly: 0.72, eccentricity: 0.007 },
        { name: 'Tierra', meanAnomaly: 1, eccentricity: 0.017 },
        { name: 'Marte', meanAnomaly: 1.52, eccentricity: 0.093 },
        { name: 'Júpiter', meanAnomaly: 5.20, eccentricity: 0.049 },
        { name: 'Saturno', meanAnomaly: 9.58, eccentricity: 0.056 },
        { name: 'Urano', meanAnomaly: 19.22, eccentricity: 0.046 },
        { name: 'Neptuno', meanAnomaly: 30.05, eccentricity: 0.010 },
        { name: 'Plutón', meanAnomaly: 39.48, eccentricity: 0.248 }
    ];

    let closestPlanet = planetData[0];
    let closestDistance = Math.abs(meanAnomaly - planetData[0].meanAnomaly) +
                          Math.abs(eccentricity - planetData[0].eccentricity);
    for (let i = 1; i < planetData.length; i++) {
        const distance = Math.abs(meanAnomaly - planetData[i].meanAnomaly) +
                         Math.abs(eccentricity - planetData[i].eccentricity);
        if (distance < closestDistance) {
            closestDistance = distance;
            closestPlanet = planetData[i];
        }
    }
    return closestPlanet;
}

// Función para agregar campos de entrada para los planetas y calcular el planeta más cercano
function addPlanetFields() {
    const numPlanets = document.getElementById('numPlanets').value;
    const planetDataDiv = document.getElementById('planetData');
    planetDataDiv.innerHTML = ''; // Limpiar los campos existentes antes de agregar nuevos

    // Crear campos de entrada para cada planeta
    for (let i = 1; i <= numPlanets; i++) {
        const planetFieldset = document.createElement('fieldset');
        const legend = document.createElement('legend');
        legend.textContent = `Planeta ${i}`;
        planetFieldset.appendChild(legend);

        // Campo de entrada para Anomalía Media (M)
        const meanAnomalyLabel = document.createElement('label');
        meanAnomalyLabel.textContent = 'Anomalía Media (M) en km²:';
        const meanAnomalyInput = document.createElement('input');
        meanAnomalyInput.type = 'text';
        meanAnomalyInput.id = `meanAnomaly${i}`;
        planetFieldset.appendChild(meanAnomalyLabel);
        planetFieldset.appendChild(meanAnomalyInput);

        // Campo de entrada para Excentricidad (e)
        const eccentricityLabel = document.createElement('label');
        eccentricityLabel.textContent = ' Excentricidad (e) en km²:';
        const eccentricityInput = document.createElement('input');
        eccentricityInput.type = 'text';
        eccentricityInput.id = `eccentricity${i}`; 
        planetFieldset.appendChild(eccentricityLabel);
        planetFieldset.appendChild(eccentricityInput);

        planetDataDiv.appendChild(planetFieldset); // Agregar el conjunto de campos al contenedor

        // Calcular el planeta más cercano cuando se cambien los valores
        meanAnomalyInput.addEventListener('change', function() {
            const closestPlanet = calculateClosestPlanet(parseFloat(meanAnomalyInput.value), parseFloat(eccentricityInput.value));
            legend.textContent = `Planeta ${closestPlanet.name}`;
        });

        eccentricityInput.addEventListener('change', function() {
            const closestPlanet = calculateClosestPlanet(parseFloat(meanAnomalyInput.value), parseFloat(eccentricityInput.value));
            legend.textContent = `Planeta ${closestPlanet.name}`;
        });
    }
}


// Función para mostrar mensaje de ingreso de datos
function enterData() {
    clearOutput(); // Limpiar la salida
    document.getElementById('output').innerHTML = `
        <div style="text-align: center; margin-top: 20px;">
            <p><b>Ingrese los datos de los planetas y luego haga clic en 'Calcular Error Cuadrático Medio'.</b></p>
            <img src="./img/ug.png" alt="Ingreso de Datos" style="max-width: 280px;">
        </div>
    `;
}

// Función para calcular la anomalía excéntrica y el error cuadrático medio
function calculateEccentricAnomaly() {
    const numPlanets = parseInt(document.getElementById('numPlanets').value);
    let totalMeanAnomaly = 0;
    let totalEccentricity = 0;
    let eccentricAnomalies = []; // Arreglo para almacenar anomalías excéntricas calculadas
    let iterationOutput = ''; // Variable para almacenar las iteraciones del cálculo

    // Sumar las anomalías medias y las excentricidades de todos los planetas
    for (let i = 1; i <= numPlanets; i++) {
        const meanAnomaly = parseFloat(document.getElementById(`meanAnomaly${i}`).value);
        const eccentricity = parseFloat(document.getElementById(`eccentricity${i}`).value);
        totalMeanAnomaly += meanAnomaly;
        totalEccentricity += eccentricity;

        let E = meanAnomaly; // Suposición inicial para E

        // Parámetros del método de Newton-Raphson
        const tolerance = 1e-10;
        const maxIterations = 100;

        iterationOutput += `<h3>Planeta ${i}</h3>`; // Mostrar información del planeta actual

        // Iteraciones del método de Newton-Raphson
        for (let j = 0; j < maxIterations; j++) {
            // Calcular la anomalía media en la iteración actual
            const iterationMeanAnomaly = E - eccentricity * Math.sin(E);
            // Calcular la derivada de la ecuación de la anomalía excéntrica
            const derivative = 1 - eccentricity * Math.cos(E);
            // Calcular el cambio en la anomalía excéntrica en esta iteración
            const delta = (iterationMeanAnomaly - meanAnomaly) / derivative;

            E -= delta; // Actualizar E en cada iteración

            // Agregar información sobre la iteración actual a la salida
            iterationOutput += `<p>Iteración ${j + 1}: Anomalía Excéntrica (E) = ${E.toFixed(10)}, Derivada = ${derivative.toFixed(10)}, ΔE = ${delta.toFixed(10)}</p>`;

            // Verificar si la diferencia entre iteraciones es menor que la tolerancia
            if (Math.abs(delta) < tolerance) {
                // Si la convergencia se alcanza, agregar E al arreglo y salir del bucle
                eccentricAnomalies.push(E);
                break;
            }
        }
    }

    // Calcular el error cuadrático medio por planeta
    let sumaErroresCuadraticos = 0;
    for (let i = 0; i < numPlanets; i++) {
        const meanAnomaly = parseFloat(document.getElementById(`meanAnomaly${i+1}`).value);
        const calculatedMeanAnomaly = eccentricAnomalies[i];
        sumaErroresCuadraticos += Math.pow(meanAnomaly - calculatedMeanAnomaly, 2);
    }
    const errorCuadraticoMedio = Math.sqrt(sumaErroresCuadraticos / numPlanets).toFixed(2);

    // Mostrar los resultados en el elemento de salida
    let output = `<div>${iterationOutput}</div>`; // Agregar las iteraciones al resultado
    output += `<p><b>Error Cuadrático Medio por Planeta:</b> <span style="color: blue; font-weight: bold">${errorCuadraticoMedio} km²</span></p>`;
    document.getElementById('output').innerHTML = output;
}




// Función para limpiar el formulario y recargar la página
function clearForm() {
    document.getElementById("numPlanets").value = "1";
    document.getElementById('planetData').innerHTML = ''; // Limpiar campos de entrada para los planetas
    clearOutput(); // Limpiar la salida
    window.location.reload(); // Recargar la página
}

// Función para limpiar la salida
function clearOutput() {
    document.getElementById('output').innerHTML = ''; // Limpiar la salida
}


// Función para mostrar información sobre Anomalía Media (M)
function showMeanAnomalyInfo() {
    clearOutput(); // Limpiar la salida
    const info = `
        <h2>Anomalía Media (M)</h2>
        <p>La Anomalía Media (M) es un parámetro angular que representa el progreso de un cuerpo en una órbita elíptica alrededor de un foco en el tiempo. Se define como el ángulo que recorrería un cuerpo si se moviera con una velocidad angular constante en una órbita circular con el mismo período orbital que la órbita elíptica real.</p>
        <img src="./img/ug.png" alt="Anomalía Media" style="display: block; margin: 0 auto; max-width: 280px;">
    `;
    document.getElementById("output").innerHTML = info;
}

// Función para mostrar información sobre Excentricidad (e)
function showEccentricityInfo() {
    clearOutput(); // Limpiar la salida
    const info = `
        <h2>Excentricidad (e)</h2>
        <p>La Excentricidad (e) de una órbita es una medida de cuánto una órbita se desvía de ser circular. Se calcula como el cociente entre la distancia focal y el semieje mayor de la elipse. La excentricidad varía de 0 para una órbita circular a valores próximos a 1 para órbitas muy alargadas.</p>
        <img src="./img/ug.png" alt="Excentricidad" style="display: block; margin: 0 auto; max-width: 280px;">
    `;
    document.getElementById("output").innerHTML = info;
}
