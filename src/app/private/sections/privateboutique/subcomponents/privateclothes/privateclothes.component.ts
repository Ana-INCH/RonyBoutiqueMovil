import { Component } from '@angular/core';

@Component({
  selector: 'app-privateclothes',
  templateUrl: './privateclothes.component.html',
  styleUrls: ['./privateclothes.component.css']
})
export class PrivateclothesComponent {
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
