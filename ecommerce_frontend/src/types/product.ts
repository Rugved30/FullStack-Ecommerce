export interface Category {
    id: number;
    name: string;
}

export interface Image {
    id: number;
    downloadUrl: string;
}

export interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    inventory: number;
    description: string;
    category: Category;
    images: Image[];
}

export interface ApiResponse<T> {
    message: string;
    data: T;
}