import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-public-register',
  templateUrl: './public-register.component.html',
  styleUrls: ['../public-login/public-login.component.css']
})

export class PublicRegisterComponent {

  constructor(private router: Router) { }

  new_user = {
    name: "",
    username: "",
    password: ""
  }

  register() {
    if (this.new_user.name != "" && this.new_user.username != "" && this.new_user.password != "") {

      if (this.new_user.username == "cliente" && this.new_user.password == "cliente123") {
        localStorage.setItem("username", this.new_user.username);
        alert("Registrado Correctamente, ahora puedes iniciar sesión con esta cuenta");
        this.router.navigate(['/login'])
      }

      else {
        alert("Datos incorrectos");
      }
    }

    else {
      alert("Los campos no pueden estar vacíos")
    }

  }//cierre del método login
}


