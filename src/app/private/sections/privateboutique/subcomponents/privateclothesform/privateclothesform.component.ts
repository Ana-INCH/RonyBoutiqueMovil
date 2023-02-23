import { Component } from '@angular/core';

@Component({
  selector: 'app-privateclothesform',
  templateUrl: './privateclothesform.component.html',
  styleUrls: ['../../privateboutique.component.css']
})
export class PrivateclothesformComponent {
  agregarTalla = 2;
  mostrarTalla2 = false;
  mostrarTalla3 = false;
  mostrarTalla4 = false;
  mostrarTalla5 = false;
  mostrarButtonTalla = true;

  agregarTallaF() {
    if (this.agregarTalla === 2) {
      this.mostrarTalla2 = true;
    } else if (this.agregarTalla === 3) {
      this.mostrarTalla3 = true;
    } else if (this.agregarTalla === 4) {
      this.mostrarTalla4 = true;
    } else if (this.agregarTalla === 5) {
      this.mostrarTalla5 = true;
      this.mostrarButtonTalla = false;
    }
    this.agregarTalla++;
  }
}
