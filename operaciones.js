import { readFile, writeFile } from 'node:fs/promises';

//escribir de forma asincronica
const escribirCitas = async (citas) => {
    try {
        await writeFile("citas.json", JSON.stringify(citas));
    } catch (error) {
        console.log(error);
    }
}
// agregar a la lista de mascotas

const registrar = async (nombre, edad, tipo, color, enfermedad) => {
    const citas = await leerCitas();
    citas.push({
    nombreDelAnimal: nombre,
    edad: edad,
    tipoDeAnimal: tipo,
    colorDelAnimal: color,
    enfermedad: enfermedad,
    });
    await escribirCitas(citas);
    console.log("cita agregada")
};

const leer = async () => {
    const citas = await leerCitas();
    console.log(citas);
};


//leer de forma asincronica
const leerCitas = async () => {
    try {
        return JSON.parse(await readFile("citas.json", "utf-8"));
    }
    catch {
        await writeFile("citas.json", JSON.stringify([]));
        return [];
    }
};

export {registrar, leer};