import { TaskCollection } from "./TaskCollection";

const tareas = new TaskCollection("Nombre del alumno");

console.log("=== CRUD de tareas con TypeScript ===");

console.log("\nCREATE: Agregar tareas");
const tareaEstudiar = tareas.addTask("Estudiar TypeScript");
tareas.addTask("Practicar clases y objetos");
tareas.addTask("Subir el proyecto a GitHub");
tareas.addTask("Revisar la documentacion del ejercicio");

console.log("\nREAD: Mostrar todas las tareas");
tareas.printList(true);

console.log("\nUPDATE: Marcar una tarea como completada");
tareas.markComplete(tareaEstudiar, true);

console.log("\nREAD: Mostrar solo tareas pendientes");
tareas.printList(false);

console.log("\nDELETE: Eliminar tareas completadas");
tareas.removeComplete();

console.log("\nREAD: Mostrar la lista final");
tareas.printList(true);
