import { Component } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-public-shoppingcart',
  templateUrl: './public-shoppingcart.component.html',
  styleUrls: ['./public-shoppingcart.component.css']
})
export class PublicShoppingcartComponent {
  items:any;

  constructor(private cartService: CartService) {}

  subtotal = 0.0;
  iva = 0;
  total = 0;

  ngOnInit(){
    this.items = this.cartService.getCartItems();

    for(let i=0; i<this.items.length; i++){
      this.subtotal += this.items[i].quantity * this.items[i].product.price;
      
    }

    this.iva = this.subtotal * 0.16;

    this.total = this.subtotal + this.iva;

  }
  
}
