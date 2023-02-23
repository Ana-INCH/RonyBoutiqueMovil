import { Component } from '@angular/core';

@Component({
  selector: 'app-public-favorites',
  templateUrl: './public-favorites.component.html',
  styleUrls: ['./public-favorites.component.css']
})
export class PublicFavoritesComponent {


  favoritos = [
    {
      nombre: 'Producto 3',
      descripcion: 'Descripción del Producto 3',
      precio: 30
    }
  ];

  

}
