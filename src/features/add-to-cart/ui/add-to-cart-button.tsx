"use client"
import {Product} from "@/entities/product";
import {useAddToCart} from "@/features/add-to-cart/model/use-add-to-cart";
import {Button} from "@/shared/ui/Button";

export const AddToCartButton = ({product} : {product : Product}) => {
    const addToCart = useAddToCart()

    return(
        <Button
            className={'w-full cursor-pointer mt-3'}
            onClick={() => addToCart(product)}
        >
          افزودن به سبد
        </Button>
    )
}