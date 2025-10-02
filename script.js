// --- Lógica de la Aplicación (JavaScript) ---

// El evento DOMContentLoaded se asegura de que el script se ejecute solo cuando todo el HTML esté listo.
document.addEventListener('DOMContentLoaded', function() {
    // Selección de elementos del DOM
    const agregarPiezaBtn = document.getElementById('agregar-pieza');
    const calcularBtn = document.getElementById('calcular-btn');
    const piezasContainer = document.getElementById('piezas-container');
    const resultadosContainer = document.getElementById('resultados');

    // Función para agregar una nueva fila de pieza
    function agregarFilaDePieza(largo = '', cantidad = '') {
        const piezaDiv = document.createElement('div');
        piezaDiv.classList.add('pieza-item');
        piezaDiv.innerHTML = `
            <input type="number" placeholder="Largo de la pieza (m)" value="${largo}" step="any" class="largo-pieza">
            <input type="number" placeholder="Cantidad" value="${cantidad}" class="cantidad-pieza">
            <button class="btn-eliminar">Eliminar</button>
        `;
        piezasContainer.appendChild(piezaDiv);
    }

    // Agregar las piezas del ejemplo inicial al cargar la página
    agregarFilaDePieza(0.34, 10);
    agregarFilaDePieza(1.25, 5);
    agregarFilaDePieza(3.4, 8);
    
    // Event Listener para el botón de agregar
    agregarPiezaBtn.addEventListener('click', () => agregarFilaDePieza());

    // Event Listener para eliminar filas (usando delegación de eventos)
    piezasContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-eliminar')) {
            e.target.parentElement.remove();
        }
    });

    // Event Listener para el botón principal de calcular
    calcularBtn.addEventListener('click', function() {
        // 1. Obtener todos los datos de los inputs
        const largoMaterialBase = parseFloat(document.getElementById('largo-material').value);
        const anchoCorte = parseFloat(document.getElementById('ancho-corte').value);
        
        const piezasInputs = document.querySelectorAll('.pieza-item');
        let piezasRequeridas = [];
        piezasInputs.forEach(item => {
            const largo = parseFloat(item.querySelector('.largo-pieza').value);
            const cantidad = parseInt(item.querySelector('.cantidad-pieza').value);
            if (!isNaN(largo) && !isNaN(cantidad) && largo > 0 && cantidad > 0) {
                piezasRequeridas.push({ largo, cantidad });
            }
        });

        // Validación simple
        if (isNaN(largoMaterialBase) || isNaN(anchoCorte) || piezasRequeridas.length === 0) {
            alert("Por favor, introduce valores válidos en todos los campos.");
            return;
        }

        // 2. Ejecutar el algoritmo de corte
        const planDeCorte = calcularPlanDeCorte(largoMaterialBase, anchoCorte, piezasRequeridas);

        // 3. Mostrar los resultados en la página
        mostrarResultados(planDeCorte, largoMaterialBase, anchoCorte);
    });

    /**
     * El corazón del sistema: El algoritmo de optimización.
     * Usa una estrategia "First Fit Decreasing" (primero el que quepa, ordenado de mayor a menor).
     */
    function calcularPlanDeCorte(largoMaterial, kerf, requeridas) {
        let todasLasPiezas = [];
        requeridas.forEach(req => {
            for (let i = 0; i < req.cantidad; i++) {
                todasLasPiezas.push(req.largo);
            }
        });
        todasLasPiezas.sort((a, b) => b - a);

        let planFinal = [];
        
        while (todasLasPiezas.length > 0) {
            let barraActual = {
                piezas: [],
                cortes: 0,
                largoUsado: 0
            };
            let espacioRestante = largoMaterial;

            for (let i = todasLasPiezas.length - 1; i >= 0; i--) {
                const piezaActual = todasLasPiezas[i];
                let costoPieza = piezaActual;
                // Solo se suma el kerf si hay espacio para la pieza Y el corte
                if (espacioRestante >= piezaActual + kerf) {
                    costoPieza += kerf;
                }

                if (costoPieza <= espacioRestante) {
                    barraActual.piezas.push(piezaActual);
                    barraActual.cortes++;
                    barraActual.largoUsado += piezaActual;
                    espacioRestante -= costoPieza;
                    todasLasPiezas.splice(i, 1);
                }
            }
            planFinal.push(barraActual);
        }
        return planFinal;
    }

    /**
     * Dibuja el HTML con los resultados del plan de corte.
     */// Pega esta función actualizada en tu archivo script.js, reemplazando la original.

function mostrarResultados(plan, largoMaterial, kerf) {
    resultadosContainer.innerHTML = ''; // Limpiar resultados anteriores

    if (plan.length === 0) return;

    // --- INICIO DE LA MODIFICACIÓN ---

    // 1. Crear el botón de imprimir
    const imprimirBtn = document.createElement('button');
    imprimirBtn.id = 'imprimir-btn';
    imprimirBtn.textContent = '🖨️ Imprimir Resultados';

    // 2. Asignar el evento de impresión
    imprimirBtn.addEventListener('click', () => {
        window.print(); // Abre el diálogo de impresión del navegador
    });

    // 3. Añadir el botón al contenedor de resultados
    resultadosContainer.appendChild(imprimirBtn);

    // --- FIN DE LA MODIFICACIÓN ---


    // El resto de la función sigue igual...
    const resumenDiv = document.createElement('div');
    resumenDiv.classList.add('resumen');
    resumenDiv.textContent = `Resultado: Se necesitan ${plan.length} piezas de material base.`;
    resultadosContainer.appendChild(resumenDiv);

    plan.forEach((barra, index) => {
        const barraDiv = document.createElement('div');
        barraDiv.classList.add('barra-resultado');

        const conteoPiezas = {};
        barra.piezas.forEach(p => {
            conteoPiezas[p] = (conteoPiezas[p] || 0) + 1;
        });

        let piezasHTML = '<ul>';
        for (const largo in conteoPiezas) {
            piezasHTML += `<li>- ${conteoPiezas[largo]} pieza(s) de <b>${largo} m</b></li>`;
        }
        piezasHTML += '</ul>';
        
        const totalSangrado = barra.cortes * kerf;
        const totalConsumido = barra.largoUsado + totalSangrado;
        const merma = largoMaterial - totalConsumido;

        barraDiv.innerHTML = `
            <h3>Material Base #${index + 1}</h3>
            ${piezasHTML}
            <p><b>Total cortes:</b> ${barra.cortes}</p>
            <p class="merma">Merma (sobrante): ${merma.toFixed(4)} m</p>
        `;
        resultadosContainer.appendChild(barraDiv);
    });
}
});