import { LocalizedString } from '@angular/compiler';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private router:Router) { }
  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  eslogueado():boolean{
    return !! localStorage.getItem("name");
  }
}
