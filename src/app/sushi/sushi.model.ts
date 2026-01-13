import { Ingredient } from '../ingredient/ingredient.model';

export class Sushi {
  private ingredients: Ingredient[];
  private price: number;
  private time: number;

  constructor(ingredients: Ingredient[]) {
    this.ingredients = ingredients;

    this.price = this.calculatePrice();
    this.time = this.calculateTime();
  }

  public calculatePrice(): number {
    let totalPrice = 0;

    this.ingredients.forEach((ingredient) => {
      totalPrice += ingredient.getPrice();
    });

    return totalPrice;
  }

  public calculateTime(): number {
    let totalTime = 0;

    this.ingredients.forEach((ingredient) => {
      totalTime += ingredient.getTime();
    });

    return totalTime;
  }
}
