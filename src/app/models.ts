export class Product {
    _id?: string;
    name?: string;
    description?: string;
    price?: number;
    image?: string;
    trademark?: string;
    category?: { name: string }[];
    size?: { name: string, quantity: number }[];
}

export class CartItem {
    product?: Product;
    quantity?: number;
}