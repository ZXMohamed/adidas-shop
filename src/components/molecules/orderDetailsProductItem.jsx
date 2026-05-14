import React from 'react'
import { Link } from 'react-router';
import { X } from 'lucide-react'
import CurrencyIcon from '../atoms/currencyIcon';

function OrderDetailsProductItem({ product, productOrder, orderInfo, path = {} }) {console.log(product, productOrder, orderInfo);


    return (
        <Link {...path} className="w-full min-h-[120px] flex gap-1 max-sm:flex-wrap justify-between items-center text-white border-b-1 cursor-pointer">
            <section className="h-full flex gap-5 items-center shrink-0 w-70">
                <img src={product.data.photos[0]} className="w-[70px] sm:w-[100px] h-full"/>
                <section className="text-white">
                    <h3 className="max-sm:text-[16px]">{product.data.name}</h3>
                    <h4 className="max-sm:text-[14px]">{ productOrder?.price } <CurrencyIcon currency={ orderInfo.currency } /></h4>
                </section>
            </section>
            <section className="flex flex-wrap gap-2 m-2 sm:w-20">
                <div style={ { backgroundColor: productOrder.selectedColor } } title={productOrder.selectedColor} className={"print border w-5 h-5 rounded-2xl"}></div>
            </section>
            <section className="flex flex-wrap gap-2 m-2 sm:w-31">
                <div title={ "size : " + productOrder.selectedSize } className={ "print border py-1 px-2 text-[14px]"}>{ productOrder.selectedSize }</div>
            </section>
            <section className="flex items-center">
                <X/><span>{productOrder.selectedAmount}</span>
            </section>
        </Link>
    )
}

export default OrderDetailsProductItem;