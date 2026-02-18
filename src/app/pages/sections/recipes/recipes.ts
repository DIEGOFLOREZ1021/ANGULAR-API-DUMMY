import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../../../services/recipe.service';
import { Recipe } from '../../../shared/models/recipe.model';
import { RecipeCardComponent } from '../../../shared/components/recipe-card/recipe-card';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-recipes',
  imports: [RecipeCardComponent,CommonModule],
  templateUrl: './recipes.html'
})
export class RecipesComponent{

  recipes: Recipe[] = [];

  constructor(private recipesService: RecipesService, private changeDetectorRef: ChangeDetectorRef) {
    this.loadRecipes();
  }

  loadRecipes(){
      this.recipesService.getRecipes().subscribe({
      next:(response) => {
        this.recipes = response.recipes;
        this.changeDetectorRef.detectChanges();
      },
      error:(error) => {
        console.error('Error fetching recipes:', error);
        this.changeDetectorRef.detectChanges();
      }
    });
  }
}

