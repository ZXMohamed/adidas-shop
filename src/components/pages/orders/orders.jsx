import React, { useState } from 'react'
import FormCard from '../../molecules/form/formCard'
import { useTranslation } from 'react-i18next'
import UserOrders from '../../organisms/userOrders'
import OrderDetails from '../../organisms/orderDetails'

function Orders() {

  const { t } = useTranslation();

  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <FormCard
      title={t(`orders.title`)}
      side1={<UserOrders selectOrder={ setSelectedOrder }/>}
      side2={selectedOrder? <OrderDetails selectedOrder={ selectedOrder } /> : <></>}
    />
  )
}

export default Orders;