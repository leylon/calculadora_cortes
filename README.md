# 📐 Calculadora de Optimización de Cortes

Este es un proyecto web front-end que proporciona una herramienta para resolver el "Problema del Corte de Piezas" (*Cutting Stock Problem*). La aplicación calcula la forma más eficiente de cortar una lista de piezas requeridas a partir de materiales de un tamaño estándar, con el objetivo de minimizar el desperdicio (merma).

![Captura de pantalla de la aplicación](https://i.imgur.com/your-screenshot-url.png)
*(Recomendación: Sube una captura de pantalla de tu aplicación a un servicio como [Imgur](https://imgur.com/upload) y reemplaza la URL de arriba)*

---

## ✨ Características Principales

* **Configuración Flexible**: Define el largo del material base y el ancho del corte (sangrado o *kerf*) para adaptarse a diferentes escenarios.
* **Entrada Dinámica de Piezas**: Añade o elimina fácilmente múltiples tipos de piezas a cortar, especificando su largo y la cantidad requerida.
* **Algoritmo Eficiente**: Utiliza una implementación del algoritmo *First-Fit Decreasing* para encontrar una solución de alta calidad y bajo desperdicio.
* **Plan de Corte Detallado**: Muestra un resumen claro del total de materiales necesarios y un desglose pieza por pieza de lo que se debe cortar de cada material base.
* **Cálculo de Merma**: Informa del material sobrante en cada barra para un control total del desperdicio.
* **Resultados Imprimibles**: Incluye una función para imprimir un reporte limpio y profesional del plan de corte, ocultando la interfaz de la aplicación.
* **Diseño Limpio y Responsivo**: La interfaz es fácil de usar en computadoras de escritorio y dispositivos móviles.

---

## 🛠️ Tecnologías Utilizadas

Este proyecto está construido exclusivamente con tecnologías web estándar, sin necesidad de dependencias externas o frameworks.

* **HTML5**: Para la estructura semántica del contenido.
* **CSS3**: Para el diseño, la apariencia visual y las media queries de impresión.
* **JavaScript (ES6+)**: Para toda la lógica de la aplicación, manipulación del DOM y el algoritmo de cálculo.

---

## 🚀 Uso e Instalación

Al ser un proyecto web estático, no requiere un proceso de instalación complejo ni un servidor.

1.  **Clonar el repositorio (opción 1)**
    ```bash
    git clone [https://github.com/leylon/calculadora_cortes.git](https://github.com/leylon/calculadora_cortes.git)
    ```

2.  **Descargar los archivos (opción 2)**
    * Descarga el código fuente como un archivo ZIP y extráelo en tu computadora.

3.  **Abrir la aplicación**
    * Navega a la carpeta del proyecto y abre el archivo `index.html` en tu navegador web preferido (Google Chrome, Firefox, etc.).

¡Y listo! La calculadora estará funcionando localmente en tu máquina.

---

## 💡 ¿Cómo Funciona el Algoritmo?

La lógica principal se encuentra en la función `calcularPlanDeCorte` dentro de `script.js`. Sigue estos pasos:

1.  **Recopilación**: Reúne todas las piezas requeridas en una única lista. Por ejemplo, si se necesitan 5 piezas de 1.25m, la lista contendrá cinco veces el número `1.25`.
2.  **Ordenamiento**: Ordena esta lista de piezas de la más grande a la más pequeña. Este es el paso clave de la estrategia *First-Fit Decreasing*.
3.  **Iteración y Empaque**:
    * Toma un nuevo material base virtual.
    * Recorre la lista de piezas pendientes e intenta "empacar" la pieza más grande posible que aún quepa en el espacio restante del material base.
    * Cuando una pieza se asigna a un material, se elimina de la lista de pendientes.
    * El proceso se repite hasta que no quepan más piezas en el material actual.
4.  **Repetición**: Si aún quedan piezas en la lista de pendientes, se toma un nuevo material base y el paso 3 se repite hasta que todas las piezas hayan sido asignadas.
5.  **Resultado**: El conjunto final de materiales base con sus respectivas piezas cortadas constituye el plan de corte.

---

## 🔮 Posibles Mejoras a Futuro

* **Guardar/Cargar Listas**: Implementar la capacidad de guardar una lista de piezas en `localStorage` para no tener que reintroducirla cada vez.
* **Exportar a CSV/PDF**: Añadir botones para exportar el plan de corte a formatos de archivo estándar.
* **Visualización Gráfica**: Mostrar una representación visual de cómo se ven las piezas cortadas en cada material base.
* **Soporte 2D**: Extender la lógica para calcular cortes óptimos en paneles 2D (ej. planchas de madera, metal o vidrio).
* **Internacionalización (i18n)**: Adaptar la interfaz para soportar múltiples idiomas.

---

## Licencia

Este proyecto se distribuye bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.