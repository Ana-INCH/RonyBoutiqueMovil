import { Component } from '@angular/core';
import { InventarioService } from 'src/app/services/inventario.service';
import { CartService } from 'src/app/services/cart.service';

interface size {
  name: String;
  quantity: Number,
}

interface category {
  name: String;
}

@Component({
  selector: 'app-public-collection',
  templateUrl: './public-collection.component.html',
  styleUrls: ['./public-collection.component.css']
})
export class PublicCollectionComponent {
  productos: any;
  category: category[] = [{ name: '' }];

  sizes: size[] = [{ name: '', quantity: 0 }];

  producto = {
    _id: '',
    name: "",
    description: "",
    price: 0,
    image: "",
    trademark: "",
    size: "",
  }

  item = {
    _id: '',
    name: "",
    description: "",
    price: 0,
    image: "",
    trademark: "",
    size: "",
  }
  cantidad = 0;
  selectedSize = "";

  constructor(private inventarioService: InventarioService, private cartService: CartService) { }

  addItemToCart() {
    // console.log(this.cantidad);
    // console.log(this.selectedSize);

    this.item = {
      _id: this.producto._id,
      name: this.producto.name,
      description: this.producto.description,
      price: this.producto.price,
      image: this.producto.image,
      trademark: this.producto.trademark,
      size: this.producto.size,
    }

    this.cartService.addToCart(this.item, this.cantidad);
  }

  ngOnInit() {
    this.inventarioService.getProductos().subscribe(
      (data) => {
        this.productos = data.Clothes;
      }
    )
  }

  getProductoById(id: string, name: string, description: string, price: number, image: string, trademark: string, size: string, quantity: number) {
    this.producto._id = id;
    this.producto.name = name;
    this.producto.description = description;
    this.producto.price=price;
    this.producto.image = image;
    this.producto.trademark = trademark;
    this.producto.size = size;
    this.cantidad=quantity;
    this.addItemToCart();
  }
}
