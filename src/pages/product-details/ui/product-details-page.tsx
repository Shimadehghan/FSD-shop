import {getProduct} from "@/entities/product";
import Image from "next/image";
import {AddToCartButton} from "@/features/add-to-cart/ui/add-to-cart-button";
import {formatPrice} from "@/shared/lib/format-price";

interface Props {
    id: string
}
export const ProductDetailsPage = async  ({ id }: Props) => {
    const product = await getProduct(id)

    return(
        <main className={'container mx-auto p-6'}>
            <div className={'grid md:grid-cols-2 gap-10'}>
                <div className={'relative h-[400px]'}>
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className={'object-contain'}
                    />
                </div>
                <div>
                    <h1 className={'text-3xl font-bold'}>{product.title}</h1>
                    <p className={'text-2xl font-bold mt-6'}>
                        {formatPrice(product.price)} تومان
                    </p>
                    <p className={'text-gray-600 mt-6 leading-8'}>
                        {product.description}
                    </p>
                    <AddToCartButton product={product}/>
                </div>
            </div>
        </main>
    )
}