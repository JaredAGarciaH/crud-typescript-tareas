# crud-typescript-tareas

## Descripcion

Proyecto de consola creado con TypeScript y Node.js para practicar operaciones CRUD usando el tema **Marking Tasks Complete**. El programa permite crear tareas, leerlas, marcarlas como completadas y eliminar las tareas completadas.

## Que es CRUD

CRUD es un conjunto de operaciones basicas para manejar datos:

- **Create:** crear o agregar datos.
- **Read:** leer o mostrar datos.
- **Update:** actualizar datos existentes.
- **Delete:** eliminar datos.

En este proyecto, los datos son tareas.

## Tecnologias usadas

- TypeScript
- Node.js
- npm

## Instalacion

Clona o descarga el proyecto y ejecuta:

```bash
npm install
```

## Ejecucion

Para compilar y ejecutar el programa:

```bash
npm start
```

## Explicacion de archivos

- `src/Task.ts`: contiene la clase `Task`, que representa una tarea con id, nombre y estado de completado.
- `src/TaskCollection.ts`: contiene la clase `TaskCollection`, que administra la lista de tareas y las operaciones CRUD.
- `src/index.ts`: contiene la demostracion del programa desde consola.
- `package.json`: define los scripts y dependencias del proyecto.
- `tsconfig.json`: configura la compilacion de TypeScript.
- `.gitignore`: evita subir archivos innecesarios como `node_modules` y `dist`.
- `README.md`: explica el proyecto y como ejecutarlo.

## Autor

Jared Alejandro Garcia Hoyos
