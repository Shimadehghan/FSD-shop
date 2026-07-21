"use client"
import {useCartStore} from "@/entities/cart";
import {Product} from "@/entities/product";

export const useAddToCart = () => {
    const addItem = useCartStore(state => state.addItem)

    return (product : Product) => {
        addItem(product)
    }
}