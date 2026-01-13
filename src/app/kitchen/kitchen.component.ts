import { Component } from '@angular/core';
import { Sushi } from '../sushi/sushi.model';
import { Ingredient } from '../ingredient/ingredient.model';
import { IngredientService } from '../service/ingredient.service';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-kitchen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kitchen.component.html',
  styleUrls: ['./kitchen.component.css'],
})
export class KitchenComponent {
  sushiForm: FormGroup;
  bases: Ingredient[];
  toppings: Ingredient[];
  extras: Ingredient[];
  sauces: Ingredient[];

  constructor(private fb: FormBuilder, private ingredientService: IngredientService) {
    // Load ingredients by category
    this.bases = this.ingredientService.getByCategory('base');
    this.toppings = this.ingredientService.getByCategory('topping');
    this.extras = this.ingredientService.getByCategory('extra');
    this.sauces = this.ingredientService.getByCategory('sauce');

    // Build form
    this.sushiForm = this.fb.group({
      base: [''], // single selection
      toppings: this.buildCheckboxArray(this.toppings),
      extras: this.buildCheckboxArray(this.extras),
      sauces: this.buildCheckboxArray(this.sauces),
    });
  }

  private buildCheckboxArray(items: Ingredient[]): FormArray {
    const arr = items.map(() => this.fb.control(false));
    return this.fb.array(arr);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    const selectedBase = this.sushiForm.value.base;
    const selectedToppings = this.sushiForm.value.toppings
      .map((v: boolean, i: number) => (v ? this.toppings[i] : null))
      .filter((v: Ingredient | null) => v !== null);
    const selectedExtras = this.sushiForm.value.extras
      .map((v: boolean, i: number) => (v ? this.extras[i] : null))
      .filter((v: Ingredient | null) => v !== null);
    const selectedSauces = this.sushiForm.value.sauces
      .map((v: boolean, i: number) => (v ? this.sauces[i] : null))
      .filter((v: Ingredient | null) => v !== null);

    console.log({
      base: selectedBase,
      toppings: selectedToppings,
      extras: selectedExtras,
      sauces: selectedSauces,
    });
  }
}
