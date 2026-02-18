import { Component } from '@angular/core';
import { ProductsComponent } from '../sections/products/products';
import { RecipesComponent } from '../sections/recipes/recipes';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductsComponent, RecipesComponent],
  templateUrl: './home.html',
})
export class HomeComponent {

}
