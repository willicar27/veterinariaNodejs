
import {registrar, leer} from "./operaciones.js"


console.log("indiquenos si desea resgistrar una cita (registrar) o si desea leer las citas existentes (leer")
const argumentos = process.argv.slice(2)
const operacion = argumentos[0];

if (operacion === "registrar") {
const [nombre, edad, tipo, color, enfermedad ] = argumentos;
await registrar(nombre, edad, tipo, color, enfermedad);
} 

else if (operacion === "leer") {
    await leer();
}
else {
    console.log("Operacion no reconocida. Utilice las opciones 'registrar' o 'leer'.  Gracias");
};



