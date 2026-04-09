const inputCelsius = document.getElementById("celsius");
const btnConvertir = document.getElementById("btnConvertir");
const mensaje = document.getElementById("mensaje");
const resultadoKelvin = document.getElementById("resultadoKelvin");
const resultadoFahrenheit = document.getElementById("resultadoFahrenheit");

function convertirTemperatura() {
  let valorIngresado = inputCelsius.value.trim();

  // Validar que no esté vacío
  if (valorIngresado === "") {
    mensaje.textContent = "Error: debes ingresar un valor.";
    resultadoKelvin.textContent = "";
    resultadoFahrenheit.textContent = "";
    return;
  }

  // Convertir a número
  let celsius = Number(valorIngresado);

  // Validar que sea número
  if (isNaN(celsius)) {
    mensaje.textContent = "Error: ingresa un dato numérico válido.";
    resultadoKelvin.textContent = "";
    resultadoFahrenheit.textContent = "";
    inputCelsius.value = "";
    inputCelsius.focus();
    return;
  }

  // Fórmulas
  let kelvin = celsius + 273.15;
  let fahrenheit = (celsius * 9 / 5) + 32;

  // Mostrar resultados
  mensaje.textContent = "Conversión realizada correctamente.";
  resultadoKelvin.textContent = `Grados Kelvin: ${kelvin.toFixed(2)}`;
  resultadoFahrenheit.textContent = `Grados Fahrenheit: ${fahrenheit.toFixed(2)}`;

  // También en consola
  console.log(`Grados Kelvin: ${kelvin.toFixed(2)}`);
  console.log(`Grados Fahrenheit: ${fahrenheit.toFixed(2)}`);
}

btnConvertir.addEventListener("click", convertirTemperatura);