import { X } from 'lucide-react'
import React from 'react'
import ProductCartButton from '../atoms/buttons/productCartButton'

function CartItem({ id, name = "", photo = "", price = 0, colors = [], sizes = [], stock = 1, onChange = () => { } }) {


    return (
        <section className="w-full min-h-[120px] flex gap-5 justify-between items-center p-5 text-white">
            <section className="h-full flex gap-5 items-center">
                <img src={photo} className="w-[100px] h-full"/>
                <section className="text-white">
                    <h2 className="">{name}</h2>
                    <h3>{price}</h3>
                </section>
            </section>
            <section className="flex flex-wrap gap-2">
                { colors.map((color, inx) => {//product.data && Object.values(product.data.color)
                    return <div key={ inx } style={ { backgroundColor: color } } title={color} className="border w-5 h-5 rounded-2xl cursor-pointer"></div>
                }) }
            </section>
            <section className="flex flex-wrap gap-2">
                { sizes.map((size, inx) => {//product.data && Object.values(product.data.size)
                    return <div key={ inx } title={"size : " + size} className="border py-1 px-2 text-[14px] cursor-pointer">{ size }</div>
                }) }
            </section>
            <section className="flex items-center">
                <X/>
                <input type="number" max={ stock } min={ 1 } defaultValue={1} className="text-[20px]"/>
            </section>
            <section className="w-15">
                <ProductCartButton />
            </section>
        </section>
    )
}

export default CartItem