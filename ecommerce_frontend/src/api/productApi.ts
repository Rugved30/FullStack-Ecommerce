import api from "./axios";
import { ApiResponse, Product } from "../types/product";

export const getAllProducts = async () => {
    const response = await api.get<ApiResponse<Product[]>>("/products/all");
    return response.data;
};

export const getProductById = async (id: number) => {
    const response = await api.get<ApiResponse<Product>>(
        `/products/product/${id}/product`
    );

    return response.data;
};