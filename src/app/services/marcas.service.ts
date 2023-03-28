import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
export interface MarcasInterface {
  message: String,
  trademarks: {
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
export class MarcasService {

  private apiUrl = 'https://rony-boutique-express.vercel.app/trademarks';

  constructor(private http: HttpClient) { }

  getMarcas = () => {
    return this.http.get<MarcasInterface>(this.apiUrl);
  }

  getMarcaByName = (name: string) => {
    return this.http.get<MarcasInterface>(`${this.apiUrl}/${name}`);
  }

  addMarca = (marca: any) => {
    return this.http.post<any>(this.apiUrl, marca);
  }

  editMarca = (marca: any, id: string) => {
    return this.http.put<any>(`${this.apiUrl}/${id}`, marca);
  }

  deleteMarca = (id: string) => {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
