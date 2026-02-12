import React from 'react'
import FormCard from '../../molecules/form/formCard'
import ProductCart from '../../organisms/productCart'

function Cart() {
  return (
      <FormCard
          title={"Cart"}
          side1={<ProductCart/>}
          side2={<></>}
      ></FormCard>
  )
}

export default Cart