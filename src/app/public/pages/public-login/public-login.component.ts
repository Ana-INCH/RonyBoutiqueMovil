import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-public-login',
  templateUrl: './public-login.component.html',
  styleUrls: ['./public-login.component.css']
})
export class PublicLoginComponent {

  constructor(private router:Router){}

  user = {
    username: "",
    password: ""
  }

  login() {
    if (this.user.username != "" && this.user.password != "") {

      if (this.user.username == "administrador" && this.user.password == "admin123") {
        localStorage.setItem("username", this.user.username);
        alert("Bienvenido al sistema");
        this.router.navigate(['/client'])
      }
      else {
        alert("Usuario o contraseña incorrectos");
      }
    }
    else {
      alert("Los campos usuario y contraseña no pueden estar vacíos")
    }
  }
}