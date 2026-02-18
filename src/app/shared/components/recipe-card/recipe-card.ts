
import { Component, Input } from '@angular/core';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-card',
  templateUrl: './recipe-card.html',
})
export class RecipeCardComponent {
  @Input() recipe!: Recipe;
}

