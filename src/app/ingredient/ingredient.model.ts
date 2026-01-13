export class Ingredient {
  // Atributes
  private name: string;
  private category: string;
  private price: number;
  private time: number; // minutes

  constructor(name: string, category: string, price: number, time: number) {
    this.name = name;
    this.category = category;
    this.price = price;
    this.time = time;
  }

  public getName(): string {
    return this.name;
  }

  public getCategory(): string {
    return this.category;
  }

  public getPrice(): number {
    return this.price;
  }

  public getTime(): number {
    return this.time;
  }
}
