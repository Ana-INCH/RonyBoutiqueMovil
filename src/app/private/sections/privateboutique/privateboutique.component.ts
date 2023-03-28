import { Component } from '@angular/core';
import { InventarioService } from 'src/app/services/inventario.service';

@Component({
  selector: 'app-privateboutique',
  templateUrl: './privateboutique.component.html',
  styleUrls: ['./privateboutique.component.css']
})
export class PrivateboutiqueComponent {

  

  constructor(public inventarioService: InventarioService) { }

  scrollToEnd(tabla: string) {

    switch (tabla) {
      case "inventario":
        this.inventarioService.formAction("adding");
        break;
    }


    setTimeout(() => {
      const scrollHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const bottomPosition = scrollHeight - windowHeight;
      window.scrollTo({ top: bottomPosition, behavior: 'smooth' });
    }, 350);
  }
}
