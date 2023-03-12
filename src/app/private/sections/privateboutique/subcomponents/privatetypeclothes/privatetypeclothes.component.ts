import { Component } from '@angular/core';

@Component({
  selector: 'app-privatetypeclothes',
  templateUrl: './privatetypeclothes.component.html',
  styleUrls: ['./privatetypeclothes.component.css']
})
export class PrivatetypeclothesComponent {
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
