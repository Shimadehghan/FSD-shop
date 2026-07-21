import {getProducts} from "@/entities/product";
import {ProductGrid} from "@/widgets/product-grid";

export const HomePage = async () => {
    const products = await getProducts()

    return(
        <main className={'container mx-auto p-6'}>
            <h1 className={'text-3xl font-bold mb-8'}>
                فروشگاه
            </h1>
            <ProductGrid products={products} />
        </main>
    )
}