import React from 'react'
import FormCard from '../../molecules/form/formCard'
import ProductCart from '../../organisms/productCart'
import CartForm from '../../organisms/cartForm'
import CartPricing from '../../molecules/form/templates/cartPricing'
import Shipping from '../../molecules/form/templates/shipping'
import { useTranslation } from 'react-i18next'
import UserOrders from '../../organisms/userOrders'

function Orders() {

  const { t } = useTranslation();

  return (
      <FormCard
        title={t(`orders.title`)}
        side1={<UserOrders/>}
        side2={<></>}
      ></FormCard>
  )
}

export default Orders