import { curso, todos } from "./datos.js";
import reporte from "./calculos.js";

console.log(`Curso: ${curso}`);

for (const estudiante of todos) {
    console.log(reporte(estudiante));
}