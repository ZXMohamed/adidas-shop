import React from 'react'
import { useTranslation } from 'react-i18next'
import CurrencyIcon from '../atoms/currencyIcon';

function OrderItem({ id="", total="", currency="", itemsCount="", date="", onClick=()=>{}}) {

    const { t } = useTranslation();

    return (
        <section className="w-full min-h-[80px] flex gap-1 flex-wrap justify-between items-center p-5 text-white border-b-1 hover:bg-primary hover:text-primary-text" onClick={onClick}>
            <section className="h-full flex gap-2 items-center shrink-0">
                <b>{ t(`orders.orderItem.id`) } </b><span>{id}</span>
            </section>
            <section className="flex flex-wrap gap-2 shrink-0">
                <b>{ t(`orders.orderItem.items`) } </b><span>{itemsCount}</span>
            </section>
            <section className="flex flex-wrap gap-2 shrink-0">
                <span>{date}</span>
            </section>
            <section className="flex items-center shrink-0">
                <b>{ t(`orders.orderItem.total`) } </b> <span>{total} <CurrencyIcon currency={ currency } /> </span>
            </section>
        </section>
    )
}

export default OrderItem