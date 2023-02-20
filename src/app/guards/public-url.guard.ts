import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { LoginService } from '../services/public-login.service';

@Injectable({
  providedIn: 'root'
})
export class PublicUrlGuard implements CanActivate {

  constructor(private ServicioLogin: LoginService, private router: Router) { }
  
  canActivate(): boolean {
    if (this.ServicioLogin.eslogueado()) {
      return true;
    } 
    else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}

