import React from 'react'
import FormCard from '../../molecules/form/formCard'
import ProductCart from '../../organisms/productCart'
import CartForm from '../../organisms/cartForm'
import CartPricing from '../../molecules/form/templates/cartPricing'
import Shipping from '../../molecules/form/templates/shipping'

function Cart() {
  return (
      <FormCard
        title={"Cart"}
        side1={<ProductCart/>}
        side2={
            <CartForm>
                <CartPricing />
                <Shipping/>
            </CartForm>
        }
      ></FormCard>
  )
}

export default Cart