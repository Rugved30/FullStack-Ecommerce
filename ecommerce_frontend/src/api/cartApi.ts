import api from "./axios";
import { ApiResponse } from "../types/product";
import { Cart } from "../types/cart";

export const getCart = async (cartId: number) => {
    const response =
        await api.get<ApiResponse<Cart>>(
            `/carts/${cartId}/my-cart`
        );

    return response.data;
};

export const addItemToCart = async (
    cartId: number | null,
    productId: number,
    quantity: number
) => {

    const response =
        await api.post(
            "/cartItems/item/add",
            null,
            {
                params: {
                    cartId,
                    productId,
                    quantity
                }
            }
        );

    return response.data;
};

export const removeItem = async (
    cartId: number,
    itemId: number
) => {

    return api.delete(
        `/cartItems/cart/${cartId}/item/${itemId}/remove`
    );

};

export const updateQuantity = async (
    cartId: number,
    itemId: number,
    quantity: number
) => {

    return api.put(
        `/cartItems/cart/${cartId}/item/${itemId}/update`,
        null,
        {
            params: {
                quantity
            }
        }
    );

};