
// Configuración
const codigoCorrecto = "A1234";
const paginaDestino = "bienvenido.html";

const casillas = document.querySelectorAll(".codigo");
const boton = document.getElementById("validar");
const mensaje = document.getElementById("mensaje");

// Movimiento automático entre casillas
casillas.forEach((casilla, indice) => {

    casilla.addEventListener("input", () => {

        casilla.value = casilla.value
            .replace(/[^a-zA-Z0-9]/g, "")
            .toUpperCase()
            .slice(0, 1);

        if (casilla.value && indice < 4) {
            casillas[indice + 1].focus();
        }

        mensaje.textContent = "";
    });

    // Retroceso
    casilla.addEventListener("keydown", (evento) => {

        if (evento.key === "Backspace" &&
            casilla.value === "" &&
            indice > 0) {

            casillas[indice - 1].focus();
        }

        // Validar al presionar ENTER
        if (evento.key === "Enter") {
            validarCodigo();
        }

    });

});

// Validación al pulsar la imagen roja
boton.addEventListener("click", validarCodigo);

// Función de validación
function validarCodigo() {

    const codigoIngresado = Array.from(casillas)
        .map(casilla => casilla.value)
        .join("");

    if (codigoIngresado.length !== 5) {

        mensaje.style.color = "red";
        mensaje.textContent = "Introduce los cinco caracteres.";

        return;
    }

    if (codigoIngresado === codigoCorrecto) {

        mensaje.style.color = "green";
        mensaje.textContent = "Código correcto.";

        window.location.href = paginaDestino;

    } else {

        mensaje.style.color = "red";
        mensaje.textContent = "Código incorrecto.";

        casillas.forEach(casilla => {
            casilla.value = "";
        });

        casillas[0].focus();
    }

}
