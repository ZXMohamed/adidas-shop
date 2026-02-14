import React, { useState } from 'react'
import FormCard from '../../molecules/form/formCard'
import ProductCart from '../../organisms/productCart'
import CartForm from '../../organisms/cartForm'
import CartPricing from '../../molecules/form/templates/cartPricing'
import Shipping from '../../molecules/form/templates/shipping'
import { useTranslation } from 'react-i18next'

function Cart() {

  const { t } = useTranslation();

  return (
      <FormCard
        title={t(`cart.title`)}
        side1={<ProductCart/>}
        side2={
            <CartForm>
              <CartPricing />
              <Shipping />
            </CartForm>
        }
      ></FormCard>
  )
}

export default Cart