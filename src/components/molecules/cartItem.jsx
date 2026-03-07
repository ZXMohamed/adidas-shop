import { SquareCheckBig, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import ProductCartButton from '../atoms/buttons/productCartButton'
import CurrencyIcon from '../atoms/currencyIcon';
import { cn } from '../../lib/utils';

function CartItem({ user, id, name = "", photos = "", price = 0, currency="", colors = [], sizes = [], stock = 0, isInCart=false, onChange = () => { } }) {

    const [selectedAmount, setAmount] = useState(1);
    const [selectedColor, setColor] = useState(null);
    const [selectedSize, setSize] = useState(null);


    useEffect(() => {
        onChange( id, price, stock, selectedAmount, selectedColor, selectedSize );
    }, [selectedAmount, selectedColor, selectedSize]);


    return (
        <section className="w-full min-h-[120px] flex gap-y-3 gap-x-1 sm:gap-1 max-sm:flex-wrap justify-between items-center p-5 text-white border-b-1">
            { isInCart && <SquareCheckBig /> }
            <section className="h-full flex gap-2 items-center shrink-0 w-70">
                <img src={photos[0]} className="w-[80px] sm:w-[100px] h-full"/>
                <section className="text-white">
                    <h2 className="max-sm:text-[16px]">{name}</h2>
                    <h3 className="max-sm:text-[14px]">{ price } <bdi><CurrencyIcon currency={ currency } /></bdi> </h3>
                </section>
            </section>
            <section className="flex flex-wrap gap-2 w-20">
                { colors.map((color, inx) => {
                    return <div
                        key={ inx }
                        style={ { backgroundColor: color } }
                        title={ color }
                        onClick={ () => color == selectedColor ? setColor(null) : setColor(color) }
                        className={cn("border w-5 h-5 rounded-2xl cursor-pointer ", (color == selectedColor ? "opacity-100" : "opacity-40") )}></div>
                }) }
            </section>
            <section className="flex flex-wrap gap-2 w-31">
                { sizes.map((size, inx) => {
                    return <div
                        key={ inx }
                        title={ "size : " + size }
                        onClick={ () => size == selectedSize ? setSize(null) : setSize(size) }
                        className={cn("border py-1 px-2 text-[14px] cursor-pointer ", (size == selectedSize ? "bg-white text-black" : "hover:bg-white hover:text-black")) }>{ size }</div>
                }) }
            </section>
            <section className="flex items-center">
                <X/>
                <input type="number" max={ stock } min={ 1 } defaultValue={1} onChange={(e)=>{setAmount(e.target.value)}} className="text-[20px] w-13"/>
            </section>
            <section className="w-15 shrink-0">
                <ProductCartButton id={id} user={ user }/>
            </section>
        </section>
    )
}

export default CartItem