import {useQuery} from "@tanstack/react-query";
import {getProduct, getProducts} from "@/entities/product/model/api";

export const useProductsQuery = () => {
    useQuery({
        queryKey: ['products'],
        queryFn: getProducts
    })
}

export const useProductQuery = (id: string) => {
    useQuery({
        queryKey: ['product' , id],
        queryFn: () => getProduct(id)
    })
}