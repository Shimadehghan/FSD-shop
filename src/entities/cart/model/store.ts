import { Product } from '@/entities/product'
import {create} from "zustand/react";


interface CartState {
    items: Product[]
    addItem: (item : Product) => void
    removeItem: (item : Product) => void
}

export const useCartStore = create<CartState>(set => ({
    items: [],

    addItem: item =>
        set(state => ({
            items: [...state.items,item],
        })),

    removeItem: id =>
        set(state => ({
            items: state.items.filter(i => i.id !== id),
        })),
}))