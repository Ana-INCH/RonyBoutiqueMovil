import { Component } from '@angular/core';

interface Product {
  name: string;
  category: string;
  price: number;
  description: string;
}

@Component({
  selector: 'app-public-search',
  templateUrl: './public-search.component.html',
  styleUrls: ['../../pages/public-index/public-index.component.css']
})

export class PublicSearchComponent {
  searchTerm: string = '';
  products: Product[] = [
    { name: 'Producto 1', category: 'Categoría 1', price: 12, description: "Description",  },
    { name: 'Producto 2', category: 'Categoría 2', price: 12, description: "Description",  },
    { name: 'Producto 3', category: 'Categoría 1', price: 12, description: "Description",  },
    { name: 'Producto 4', category: 'Categoría 3', price: 12, description: "Description",  },
    { name: 'Producto 5', category: 'Categoría 2', price: 12, description: "Description",  },
    { name: 'Producto 6', category: 'Categoría 3', price: 12, description: "Description",  }
  ];
  filteredProducts: Product[] = [];

  searchProducts() {
    this.filteredProducts = this.products.filter(product => {
      return product.name.toLowerCase().includes(this.searchTerm.toLowerCase());
    });
  }
}
