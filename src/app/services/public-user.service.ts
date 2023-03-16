import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PublicUserService {

  private user = {
    name: 'Juan Pérez',
    email: 'juan.perez@example.com',
    phone: '123456789',
    address: 'Calle 123',
    image: '../../assets/img/gallery/country.png'
  };

  constructor() { }

  getUserInfo(): any {
    return this.user;
  }
}