import { Product } from "./product";

export interface CartItem {
    itemId: number;
    quantity: number;
    unitPrice: number;
    product: Product;
}

export interface Cart {
    cartId: number;
    totalAmount: number;
    items: CartItem[];
}