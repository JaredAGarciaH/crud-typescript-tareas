import { Task } from "./Task";

export class TaskCollection {
  private taskItems: Task[] = [];
  private nextId = 1;

  constructor(public username: string) {}

  addTask(taskName: string): number {
    const newTask = new Task(this.nextId, taskName);
    this.taskItems.push(newTask);
    this.nextId++;

    return newTask.id;
  }

  getTaskById(id: number): Task | undefined {
    return this.taskItems.find((item) => item.id === id);
  }

  getTaskItems(includeComplete: boolean): Task[] {
    return this.taskItems.filter((item) => includeComplete || !item.complete);
  }

  markComplete(id: number, complete: boolean): void {
    const task = this.getTaskById(id);

    if (task) {
      task.complete = complete;
      console.log(`La tarea "${task.task}" fue actualizada.`);
    } else {
      console.log(`No se encontro una tarea con el id ${id}.`);
    }
  }

  removeComplete(): void {
    this.taskItems = this.taskItems.filter((item) => !item.complete);
    console.log("Las tareas completadas fueron eliminadas.");
  }

  printList(includeComplete: boolean): void {
    const tasks = this.getTaskItems(includeComplete);

    console.log(`Lista de tareas de ${this.username}:`);

    if (tasks.length === 0) {
      console.log("No hay tareas para mostrar.");
      return;
    }

    tasks.forEach((item) => item.printDetails());
  }
}
