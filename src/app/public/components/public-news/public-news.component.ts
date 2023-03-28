import { Component } from '@angular/core';
import { InventarioService } from 'src/app/services/inventario.service';

@Component({
  selector: 'app-public-news',
  templateUrl: './public-news.component.html',
  styleUrls: ['./public-news.component.css']
})
export class PublicNewsComponent {
  productos: any;

  constructor(private inventarioService: InventarioService){}
  ngOnInit() {
    this.filtrar("zapatos")
  }
  filtrar(categoria: string) {
    this.inventarioService.getProductoByCategoria(categoria).subscribe(
      (data)=>{
        this.productos = data.Clothes;
      }
    )
  }
}
