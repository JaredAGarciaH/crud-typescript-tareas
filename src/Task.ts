export class Task {
  constructor(
    public id: number,
    public task: string,
    public complete: boolean = false
  ) {}

  printDetails(): void {
    const estado = this.complete ? "Completada" : "Pendiente";
    console.log(`${this.id}. ${this.task} - ${estado}`);
  }
}
