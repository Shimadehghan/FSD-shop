"use client"
import {useCartStore} from "@/entities/cart";
import Link from "next/link";

export const Header = () => {
    const count = useCartStore(s => s.items.length)

    return(
        <header className={'border-b'}>
            <div className={'container mx-auto flex items-center justify-between p-4'}>
              <Link href={'/'} className={'text-xl font-bold'}>
                  FSD SHOP
              </Link>
                <div className={'font-medium'}>
                   ({count}) سبد خرید
                </div>
            </div>
        </header>
    )
}