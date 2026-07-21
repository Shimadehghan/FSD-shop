import {Product} from "./types";
import {api} from "@/shared/api/base";

export const getProducts = async (): Promise<Product[]> => {
    const {data} = await api.get('/products')
    return data
}


export const getProduct = async (id : string) : Promise<Product> => {
    const {data} = await api.get(`/products/${id}`)
    return data
}
