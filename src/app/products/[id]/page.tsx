import {ProductDetailsPage} from "@/pages/product-details/ui/product-details-page";

export default async function Page({
                                       params,
                                   }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    return <ProductDetailsPage id={id} />
}