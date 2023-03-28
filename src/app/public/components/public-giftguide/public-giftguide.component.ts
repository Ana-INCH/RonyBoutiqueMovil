import { Component } from '@angular/core';
import { InventarioService } from 'src/app/services/inventario.service';

@Component({
  selector: 'app-public-giftguide',
  templateUrl: './public-giftguide.component.html',
  styleUrls: ['./public-giftguide.component.css']
})
export class PublicGiftguideComponent {
  productos: any;

  constructor(private inventarioService: InventarioService) { }
  filtrar(categoria: string) {
    this.inventarioService.getProductoByCategoria(categoria).subscribe(
      (data) => {
        this.productos = data.Clothes;
      }
    )
  }
}
