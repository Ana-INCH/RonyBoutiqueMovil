import { Component } from '@angular/core';
import { InventarioService } from 'src/app/services/inventario.service';
import { MarcasService } from 'src/app/services/marcas.service';
import { CategoriasService } from 'src/app/services/categorias.service';

@Component({
  selector: 'app-public-search',
  templateUrl: './public-search.component.html',
  styleUrls: ['./public-search.component.css']
})

export class PublicSearchComponent {
  productos: any;
  marcas: any;
  categorias: any;
  marca={name:""}

  constructor(private inventarioService: InventarioService, private marcasService: MarcasService, private categoriasService: CategoriasService) { }
  ngOnInit() {
    this.inventarioService.getProductos().subscribe(
      (data) => {
        this.productos = data.Clothes;
      }
    )
    this.marcasService.getMarcas().subscribe(
      (data) => {
        this.marcas = data.trademarks;
      }
    )
    this.categoriasService.getCategorias().subscribe(
      (data) => {
        this.categorias = data.categorys;
      }
    )
  }
  filtrar(marca: string) {
    this.inventarioService.getProductoByMarca(marca).subscribe(
      (data) => {
        this.productos = data.Clothes;
      }
    )
  }
}
