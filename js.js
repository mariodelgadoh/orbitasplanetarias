// Constantes físicas
const G = 6.67430e-11; // Constante de gravitación universal
const M = 1.989e30; // Masa del Sol

// Función para calcular la posición del planeta en un tiempo dado
function calculateOrbit(a, e, t) {
    const r = a * (1 - e * Math.cos(t));
    const theta = t; // Usamos el tiempo como el ángulo theta
    return { r, theta };
}

// Función para calcular la anomalía excéntrica utilizando el método de Newton-Raphson
function calculateEccentricAnomaly(M, e) {
    // Valor inicial de la anomalía excéntrica (puede ser M si se quiere)
    let E = M;

    // Tolerancia para la convergencia del método
    const tolerance = 1e-10;

    // Máximo número de iteraciones
    const maxIterations = 100;

    // Iterar hasta alcanzar la precisión deseada o el número máximo de iteraciones
    for (let i = 0; i < maxIterations; i++) {
        // Calcular la anomalía media en la iteración actual
        const meanAnomaly = E - e * Math.sin(E);

        // Calcular la derivada de la anomalía media con respecto a la anomalía excéntrica
        const derivative = 1 - e * Math.cos(E);

        // Actualizar el valor de la anomalía excéntrica utilizando el método de Newton-Raphson
        const delta = (meanAnomaly - M) / derivative;
        E -= delta;

        // Verificar la convergencia
        if (Math.abs(delta) < tolerance) {
            break; // La solución ha convergido
        }
    }

    // Devolver la anomalía excéntrica calculada
    return E;
}

// Función para dibujar la órbita de un planeta
function drawOrbit(ctx, a, e, color, nombre, tiempo, esPluton) {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;

    ctx.beginPath();

    for (let t = 0; t < 2 * Math.PI; t += 0.01) {
        const { r, theta } = calculateOrbit(a, e, t + tiempo);
        const huevoFactor = esPluton ? 1 + 0.5 * Math.sin(theta) : 1; // Factor que varía la velocidad angular (simulando la forma de huevo) solo para Plutón
        const x = r * Math.cos(theta);
        const y = huevoFactor * r * Math.sin(theta);
        ctx.lineTo(centerX + x, centerY + y);
    }

    ctx.strokeStyle = color;
    ctx.stroke();
}

// Función para dibujar un planeta y hacerlo girar en su órbita
function drawPlanet(ctx, a, e, color, nombre, tiempo, radioPlaneta, velocidadAngular, esPluton) {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;

    // Calcular la anomalía excéntrica del planeta en el tiempo dado
    const M = (2 * Math.PI * tiempo) / 365.25; // Anomalía media asumiendo un año de 365.25 días
    const E = calculateEccentricAnomaly(M, e);

    // Calcular la posición del planeta en su órbita
    const r = a * (1 - e * Math.cos(E));
    let theta = E + tiempo * velocidadAngular; // Calcular el ángulo basado en la velocidad angular
    theta %= 2 * Math.PI; // Asegurarse de que el ángulo esté en el rango de 0 a 2*PI

    // Calcular el factor de forma de huevo solo para Plutón
    const huevoFactor = esPluton ? 1 + 0.5 * Math.sin(theta) : 1; // Factor que varía la velocidad angular (simulando la forma de huevo) solo para Plutón

    // Calcular la posición del planeta en su órbita considerando el factor de forma de huevo
    const x = r * Math.cos(theta);
    const y = huevoFactor * r * Math.sin(theta);

    // Dibujar el planeta como un círculo
    ctx.beginPath();
    ctx.arc(centerX + x, centerY + y, radioPlaneta, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();

    // Dibujar nombre del planeta cerca del círculo
    ctx.fillStyle = color;
    ctx.fillText(nombre, centerX + x + 10, centerY + y + radioPlaneta + 10); // Ajustamos la posición para que esté cerca del planeta
}

// Función para calcular el error cuadrático medio entre las posiciones predichas y observadas de los planetas
function calculateError(predichas, observadas) {
    let errorCuadraticoMedio = 0;
    for (let i = 0; i < predichas.length; i++) {
        const errorX = predichas[i].x - observadas[i].x;
        const errorY = predichas[i].y - observadas[i].y;
        errorCuadraticoMedio += Math.pow(errorX, 2) + Math.pow(errorY, 2);
    }
    errorCuadraticoMedio /= predichas.length;
    return errorCuadraticoMedio;
}

// Función principal
function main() {
    const canvas = document.getElementById("orbitCanvas");
    const ctx = canvas.getContext("2d");

    // Parámetros orbitales de los planetas (semieje mayor, excentricidad, color, nombre y velocidad de rotación)
    const planetas = [
        { nombre: "Mercurio", a: 28.95, e: 0.01, color: "orange", velocidad: 1.5, esPluton: false },
        { nombre: "Venus", a: 54.105, e: 0.03, color: "yellow", velocidad: 1.0, esPluton: false },
        { nombre: "Tierra", a: 74.8, e: 0.01, color: "lightblue", velocidad: 0.8, esPluton: false },
        { nombre: "Marte", a: 113.96, e: 0.01, color: "red", velocidad: 0.5, esPluton: false },
        { nombre: "Júpiter", a: 259.52, e: 0.001, color: "lightcoral", velocidad: 0.3, esPluton: false },
        { nombre: "Saturno", a: 286.70, e: 0.001, color: "khaki", velocidad: 0.2, esPluton: false },
        { nombre: "Urano", a: 319.16, e: 0.001, color: "lightgreen", velocidad: 0.15, esPluton: false },
        { nombre: "Neptuno", a: 374.58, e: 0.003, color: "lightseagreen", velocidad: 0.1, esPluton: false },
        { nombre: "Plutón", a: 412.675, e: 0.01, color: "gray", velocidad: 0.2, esPluton: true }
    ];

    // Posiciones observadas de los planetas (suponiendo que tienes datos observacionales)
    const posicionesObservadas = [
        { x: 100, y: 150 },
        { x: 200, y: 250 },
        { x: 300, y: 350 },
        { x: 400, y: 450 },
        { x: 500, y: 550 },
        { x: 600, y: 650 },
        { x: 700, y: 750 },
        { x: 800, y: 850 },
        { x: 900, y: 950 } // Posición observada de Plutón
    ];

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Tiempo en segundos (puedes ajustar la velocidad de la animación cambiando el valor)
        let tiempo = Date.now() * 0.0001;

        // Dibujar el Sol como un punto en el centro
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const solRadio = 20; // Tamaño del Sol
        ctx.beginPath();
        ctx.arc(centerX, centerY, solRadio, 0, 2 * Math.PI);
        ctx.fillStyle = "yellow"; // Color amarillo
        ctx.fill();

        // Arrays para almacenar las posiciones predichas de los planetas
        const posicionesPredichas = [];

        // Dibujar órbitas y planetas y calcular posiciones predichas
        planetas.forEach(planeta => {
            drawOrbit(ctx, planeta.a, planeta.e, planeta.color, planeta.nombre, tiempo, planeta.esPluton);
            drawPlanet(ctx, planeta.a, planeta.e, planeta.color, planeta.nombre, tiempo, 5, planeta.velocidad, planeta.esPluton); // El último argumento es la velocidad angular del planeta

            // Calcular posición predicha del planeta
            const M = (2 * Math.PI * tiempo) / 365.25; // Anomalía media asumiendo un año de 365.25 días
            const E = calculateEccentricAnomaly(M, planeta.e);
            const r = planeta.a * (1 - planeta.e * Math.cos(E));
            let theta = E + tiempo * planeta.velocidad; // Ajustar la velocidad de rotación
            theta %= 2 * Math.PI; // Asegurarse de que el ángulo esté en el rango de 0 a 2*PI
            const x = r * Math.cos(theta);
            const y = r * Math.sin(theta);
            posicionesPredichas.push({ x: x, y: y });
        });

        // Calcular el error cuadrático medio entre las posiciones predichas y observadas
        const error = calculateError(posicionesPredichas, posicionesObservadas);

        // Mostrar el error en el contenedor HTML
        const errorContainer = document.getElementById("errorContainer");
        errorContainer.innerText = "Error cuadrático medio por planeta: " + error.toFixed(2) + " km²";
    }

    animate(); // Comenzar la animación
}

// Ejecutar la función principal al cargar la página
window.onload = main;

// Obtén el botón y el texto de error
const openPopupButton = document.getElementById('openPopup');
const errorText = document.getElementById('errorContainer');
const informationArea = document.getElementById('informationArea');
const closeButton = document.getElementById('closeButton');

// Agrega un event listener para el clic en el botón
openPopupButton.addEventListener('click', function() {
    // Muestra información útil dentro del área de información
    informationArea.style.display = 'block'; // Muestra el área de información
});

// Agrega un event listener para el clic en el botón de cerrar
closeButton.addEventListener('click', function() {
    // Oculta el área de información al hacer clic en el botón de cerrar
    informationArea.style.display = 'none';
});
