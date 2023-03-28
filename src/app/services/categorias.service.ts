import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface CategoriasInterface {
  message: String,
  categorys: {
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
  }
}

@Injectable({
  providedIn: 'root'
})
export class CategoriasService {

  private apiUrl = 'https://rony-boutique-express.vercel.app/categorys';

  constructor(private http: HttpClient) { }

  getCategorias = () => {
    return this.http.get<CategoriasInterface>(this.apiUrl);
  }

  getCategoriaByName = (name: string) => {
    return this.http.get<CategoriasInterface>(`${this.apiUrl}/${name}`);
  }

  addCategoria = (categoria: any) => {
    return this.http.post<any>(this.apiUrl, categoria);
  }

  editCategoria = (categoria: any, id: string) => {
    return this.http.put<any>(`${this.apiUrl}/${id}`, categoria);
  }

  deleteCategoria = (id: string) => {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
