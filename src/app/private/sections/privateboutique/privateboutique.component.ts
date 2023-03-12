import { Component } from '@angular/core';

@Component({
  selector: 'app-privateboutique',
  templateUrl: './privateboutique.component.html',
  styleUrls: ['./privateboutique.component.css']
})
export class PrivateboutiqueComponent {
  scrollToEnd() {
    setTimeout(() => {
      const scrollHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const bottomPosition = scrollHeight - windowHeight;
      window.scrollTo({ top: bottomPosition, behavior: 'smooth' });
    }, 350);
  }
}
