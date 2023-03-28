import { Injectable } from '@angular/core';

export class Product {
  _id?: string;
  name?: string;
  description?: string;
  price?: number;
  image?: string;
  trademark?: string;
  size?: string;
}

export class CartItem {
  product!: Product;
  quantity: number;

  constructor(product: Product, quantity: number) {
    this.product = product;
    this.quantity = quantity;
  }
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  products: Product[] = []; // arreglo de productos
  cartItems: CartItem[] = []; // arreglo de items del carrito de compras

  constructor() { }

  addToCart(product: Product, quantity: number) {
    const item = this.cartItems.find(item => item.product._id === product._id);
    if (item) {
      item.quantity += quantity;
    } else {
      this.cartItems.push({ product, quantity });
    }
    console.log(this.cartItems);
  }

  getCartItems(): CartItem[] {
    return [...this.cartItems];
  }

  removeFromCart(item: CartItem) {
    const index = this.cartItems.findIndex(i => i.product._id === item.product._id);
    if (index !== -1) {
      this.cartItems.splice(index, 1);
    }
  }

}
