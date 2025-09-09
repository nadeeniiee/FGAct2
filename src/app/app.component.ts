import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  recipeName: string = "";
  orders: number | null = null;
  mainIngredients: string = "";

  updateRecipe(newName: string, newOrders: string, newIngredients: string) {
    this.recipeName = newName;
    this.orders = Number(newOrders);
    this.mainIngredients = newIngredients;
  }
}
