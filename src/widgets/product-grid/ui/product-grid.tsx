import {Product, ProductCard} from "@/entities/product";
import {AddToCartButton} from "@/features/add-to-cart/ui/add-to-cart-button";

export const ProductGrid = ({products} : {products : Product[]}) => {
    return(
        <div className={'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'}>
            {
                products?.map(product => (
                    <div key={product.id}>
                        <ProductCard product={product}/>
                        <AddToCartButton product={product}/>
                    </div>
                ))
            }
        </div>

    )
}