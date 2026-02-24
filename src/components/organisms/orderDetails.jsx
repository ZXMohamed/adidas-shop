import React from 'react'
import { useTranslation } from 'react-i18next'
import { secondsToData } from '../../utils/date';
import CurrencyIcon from '../atoms/currencyIcon';
import OrderDetailsProductItem from '../molecules/orderDetailsProductItem';
import { useGetOrderProductsQuery } from '../../state/server/order';
import { Country, State } from 'country-state-city';
import Loading from '../atoms/loading';
import useConvertCurrency from '../../hooks/useConvertCurrency';
import Label from '../atoms/label';


function OrderDetails({ selectedOrder }) {
    
    const { t } = useTranslation();

    const { convertCurrency, currency } = useConvertCurrency();

    const { data: orderProductsData, isSuccess: orderProductsSuccess, isLoading: orderProductsLoading, isError: orderProductsError, error: orderProductsErrorMessage } = useGetOrderProductsQuery({ ids: (selectedOrder?.order) ? Object.keys(selectedOrder.order) : [] });

    return (
        <section className={ `orderDetails w-full flex flex-col gap-2 lg:mt-25 p-5 text-white h-[580px] overflow-y-scroll` } >
            
            { orderProductsError && <Label title={t(`label.error.title`)} message={orderProductsErrorMessage} className={"bg-error"}/> }

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.orderTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.id`)}</h3>
                <h4 className="max-sm:text-[14px]">{ selectedOrder.id}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.selected`)}</h3>
                <h4 className="max-sm:text-[14px]">{ selectedOrder.orderInfo.selected}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.paymentMethod`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder.orderInfo.paymentMethod}</h4>
            </section>
                    
            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.pricingTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.price`)}</h3>
                <h4 className="max-sm:text-[14px]">{convertCurrency(selectedOrder.orderInfo.price).amount} <CurrencyIcon currency={currency}/></h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.shipping`)}</h3>
                <h4 className="max-sm:text-[14px]">{convertCurrency(selectedOrder.orderInfo.shipping).amount} <CurrencyIcon currency={currency}/></h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.total`)}</h3>
                <h4 className="max-sm:text-[14px]">{convertCurrency(selectedOrder.orderInfo.total).amount} <CurrencyIcon currency={currency}/></h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.currency`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder.orderInfo.currency}</h4>
            </section>
                    
            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.dateTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.dateTime`)}</h3>
                <h4 className="max-sm:text-[14px]">{secondsToData(selectedOrder.date).dateTime}</h4>
            </section>

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.connectionTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.phone`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder.orderInfo.phone}</h4>
            </section>

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.addressTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.pinCode`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder.orderInfo.pinCode}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.address`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder.orderInfo.address}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.state`)}</h3>
                <h4 className="max-sm:text-[14px]">{State.getStateByCode(selectedOrder.orderInfo.state).name}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.country`)}</h3>
                <h4 className="max-sm:text-[14px]">{Country.getCountryByCode(selectedOrder.orderInfo.country).name}</h4>
            </section>

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.items`)}</h2>
            </section>

            <section>
                {orderProductsLoading && <Loading/>}
                { orderProductsSuccess && Object.keys(orderProductsData).map((id) => {

                    const { amount, currency } = convertCurrency(selectedOrder.order[id]?.price);
                    
                    return <OrderDetailsProductItem
                        key={ id }
                        name={ orderProductsData[id].name }
                        photos={ orderProductsData[id].photos }
                        price={ amount }
                        currency={ currency }
                        color={ selectedOrder.order[id]?.selectedColor }
                        size={ selectedOrder.order[id]?.selectedSize }
                        amount={ selectedOrder.order[id]?.selectedAmount }
                        path={ { to: `/store/${orderProductsData[id].name.toLowerCase()}/${id}/details`, state: { product: { id, data: orderProductsData[id] } } } } />
                    })
                }
            </section>

        </section>
  )
}

export default OrderDetails;