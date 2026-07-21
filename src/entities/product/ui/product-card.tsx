import {Product} from "../model/types";
import Link from "next/link";
import Image from "next/image";
import {formatPrice} from "@/shared/lib/format-price";

export const ProductCard = ({product}: { product: Product }) => {
    return (
        <Link href={`/products/${product.id}`} className={'border rounded-xl p-4 block'}>
            <div className={'relative h-48'}>
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className={'object-contain'}
                />
            </div>
            <h3 className={'mt-4 font-semibold line-clamp-2'}>
                {product.title}
            </h3>
            <p className={'mt-2 text-lg font-bold'}>
                {formatPrice(product.price)}تومان
            </p>
        </Link>
    )
}