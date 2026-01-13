import { Injectable } from '@angular/core';
import { Ingredient } from '../ingredient/ingredient.model';

@Injectable({
  providedIn: 'root',
})
export class IngredientService {
  public ingredients: Ingredient[] = [
    new Ingredient('rice', 'base', 1, 10),
    new Ingredient('nori & rice', 'base', 1.2, 12),
    new Ingredient('salmon', 'topping', 0.8, 4),
    new Ingredient('tuna', 'topping', 0.8, 5),
    new Ingredient('cucumber', 'topping', 0.5, 3),
    new Ingredient('chicken', 'extra', 1.3, 6),
    new Ingredient('avocado', 'extra', 1.15, 3),
    new Ingredient('wasabi', 'sauce', 1.2, 1),
  ];

  public getIngredients(): Ingredient[] {
    return this.ingredients;
  }

  public getIngredient(name: string): Ingredient | undefined {
    for (const ingredient of this.ingredients) {
      if (ingredient.getName().toLowerCase() === name.toLowerCase()) {
        return ingredient;
      }
    }
    return undefined;
  }

  public getByCategory(category: string): Ingredient[] {
    return this.ingredients.filter((i) => i.getCategory().toLowerCase() === category.toLowerCase());
  }
}
