import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';

export interface ProductosInterface {
  message: String,
  Clothes: {
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    image: {
      type: String,
    },
    trademark: {
      type: String
    }
    category: [
      {
        name: String
      }
    ],
    size: [
      {
        name: String,
        quantity: Number
      }
    ]
  }
}

export interface ProductoInterface {
  message: String,
  GetClothe: {
    _id: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    image: {
      type: String,
    },
    trademark: {
      type: String
    },
    category: [
      {
        name: String
      }
    ],
    size: [
      {
        name: String,
        quantity: Number
      }
    ]
  }
}

interface size {
  name: String;
  quantity: Number,
}

interface category {
  name: String;
}

@Injectable({
  providedIn: 'root'
})
export class InventarioService {

  editAndDeleteEvent = new EventEmitter();

  category: category[] = [{ name: '' }];

  sizes: size[] = [{ name: '', quantity: 0 }];

  //Variable para lograr recuperar los datos y mostrarlos en los formularios al editar o borrar
  producto = {
    _id: "",
    name: "",
    description: "",
    price: 0,
    image: "",
    trademark: "",
    category: this.category,
    size: this.sizes
  }

  updateProductoVariable(data: any){
    this.producto._id = data._id;
    this.producto.name = data.name;
    this.producto.description = data.description;
    this.producto.price = data.price;
    this.producto.image = data.image;
    this.producto.trademark = data.trademark;
    
    this.category.splice(0, this.category.length);
    for (let i = 0; i < data.category.length; i++) {
      this.producto.category.push({ name: data.category[i].name });
    }

    this.sizes.splice(0, this.sizes.length);
    for (let i = 0; i < data.size.length; i++) {
      this.producto.size.push({ name: data.size[i].name, quantity: data.size[i].quantity });
    }

  }

  //Variables para saber cuando mostrar que formulario
  isAdding = true;
  isEditing = false;
  isDeleting = false;

  formAction(action: string) {
    switch (action) {
      case "adding":
        this.isAdding = true;
        this.isEditing = false;
        this.isDeleting = false;

        this.editAndDeleteEvent.emit();
        break;

      case "editing":
        this.isAdding = false;
        this.isEditing = true;
        this.isDeleting = false;
        break;

      case "deleting":
        this.isAdding = false;
        this.isEditing = false;
        this.isDeleting = true;
        break;
    }
  }

  private apiUrl = 'https://rony-boutique-express.vercel.app/clothe';
  // private apiUrl = 'http://localhost:3001/clothe';

  constructor(private http: HttpClient) { }

  getProductos = () => {
    return this.http.get<ProductosInterface>(this.apiUrl);
  }

  getProductoById = (id: string) => {
    return this.http.get<ProductoInterface>(`${this.apiUrl}/id/${id}`);
  }

  getProductoByName = (name: string) => {
    return this.http.get<ProductoInterface>(`${this.apiUrl}/${name}`);
  }

  updateProductoVariableComponent = () => {
    this.editAndDeleteEvent.emit();
  }

  getProductoByCategoria = (categoria: string) => {
    return this.http.get<any>(`${this.apiUrl}/category/${categoria}`);
  }

  addClothe = (producto: any) => {
    return this.http.post<any>(this.apiUrl, producto);
  }

  editClothe = (producto: any, id: string) => {
    return this.http.put<any>(`${this.apiUrl}/${id}`, producto);
  }

  deleteClothe = (id: string) => {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
  
  getProductoByMarca = (marca: string) => {
    return this.http.get<any>(`${this.apiUrl}/trademark/${marca}`);
  }
}
