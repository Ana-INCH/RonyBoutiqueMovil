import { Component, Renderer2 } from '@angular/core';
import { InventarioService } from 'src/app/services/inventario.service';

@Component({
  selector: 'app-privateclothes',
  templateUrl: './privateclothes.component.html',
  styleUrls: ['./privateclothes.component.css']
})
export class PrivateclothesComponent {

  
  isSearching = false;

  // user = {
  //   email: ""
  // }

  searchResult: any;

  sort = false;

  isSort = false;

  productos: any;

  producto = {
    name: ""
  }


  constructor(private inventarioService: InventarioService, private renderer: Renderer2) {}

  // Función que se ejecuta al iniciar el componente
  ngOnInit() {

    this.inventarioService.getProductos().subscribe(
      (data) => {
        this.productos = data.Clothes;
      }
    )

  }

  //Función para buscar por email y mostrar la otra tabla que nada mas muestra un solo registro
  searchName(name: string) {
    this.isSearching = true;

    this.inventarioService.getProductoByName(name).subscribe(
      (data) => {
        this.searchResult = data.GetClothe;
      }
    )
  }

  //Función para mostrar la tabla completa con todos los registros y borrar el input con el correo que estaba escrito
  cancelSearch() {
    this.isSearching = false;
    this.producto.name = "";
  }

  expandAndCollapse() {

    const elemento = document.querySelector('#tableboutique');
    const icono = document.querySelector('#iconExpandCollapse');

    if (elemento && elemento.classList.contains('notExpand')) {
      this.renderer.removeClass(elemento, 'notExpand');
      this.renderer.removeClass(icono, 'bx-expand-vertical');
      this.renderer.addClass(icono, 'bx-collapse-vertical');
    } else {
      this.renderer.addClass(elemento, 'notExpand');
      this.renderer.addClass(icono, 'bx-expand-vertical');
      this.renderer.removeClass(icono, 'bx-collapse-vertical');
    }

  }

  //función que se utiliza para actualizar la tabla en caso de añadir, modificar o eliminar un registro
  refreshTable() {
    this.inventarioService.getProductos().subscribe(
      (data) => {
        this.productos = data.Clothes;
      }
    )

    this.sort = false;
    this.isSort = false;
  }

  //Función que unicamente muestra los registros a la inversa (del ultimo al primero)
  sortTable() {
    if (this.isSort == false) {
      this.inventarioService.getProductos().subscribe(
        (data) => {
          this.productos = data.Clothes;

          this.productos.reverse();
        }
      )

      this.sort = true;
      this.isSort = true;
    } else {
      this.refreshTable();
    }
  }

  //Función utilizada para que se muestre el formulario (aunque para eso lo hace el boton mismo), se desplaza hasta abajo de la página y muestra la información del usuario que se quiere editar
  scrollToEndAndEdit(id: string) {

    this.inventarioService.formAction("editing");

    this.inventarioService.getProductoById(id).subscribe(
      (data) => {
        this.inventarioService.updateProductoVariable(data.GetClothe);
        // console.log(this.inventarioService.producto);
        this.inventarioService.updateProductoVariableComponent();
      }
    )

    setTimeout(() => {
      const scrollHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const bottomPosition = scrollHeight - windowHeight;
      window.scrollTo({ top: bottomPosition, behavior: 'smooth' });
    }, 350);
  }

  scrollToEndAndDelete(id: string) {

    this.inventarioService.formAction("deleting");

    this.inventarioService.getProductoById(id).subscribe(
      (data) => {
        this.inventarioService.updateProductoVariable(data.GetClothe);
        // console.log(this.inventarioService.producto);
        this.inventarioService.updateProductoVariableComponent();
      }
    )

    setTimeout(() => {
      const scrollHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const bottomPosition = scrollHeight - windowHeight;
      window.scrollTo({ top: bottomPosition, behavior: 'smooth' });
    }, 350);
  }

  scrollToEnd() {

    // Funcion que te desplaza hasta el final del documento para mostrar el formulario.
    // Aqui debe de ejecutarse una función del servicio llamado getClientById o algo así

    setTimeout(() => {
      const scrollHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const bottomPosition = scrollHeight - windowHeight;
      window.scrollTo({ top: bottomPosition, behavior: 'smooth' });
    }, 350);
  }
}
