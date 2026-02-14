import React, { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { secondsToData } from '../../utils/date';
import { useDispatch, useSelector } from 'react-redux';
import { convertCurrency } from '../../features/currency/actions';
import CurrencyIcon from '../atoms/currencyIcon';
import OrderDetailsProductItem from '../molecules/orderDetailsProductItem';
import { useNavigate } from 'react-router';
import { selectedProductActions } from '../../state/client/selectedProduct';
import { useGetOrderProductsQuery } from '../../state/server/order';
import { Country, State } from 'country-state-city';
import Loading from '../atoms/loading';
import { ListX } from 'lucide-react';

function OrderDetails({ selectedOrder }) {
    
    const { t } = useTranslation();

    const goto = useNavigate();

    const dispatch = useDispatch();

    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);

    const { data, isSuccess, isLoading, isError } = useGetOrderProductsQuery({ ids: selectedOrder?.order ? Object.keys(selectedOrder.order) : [] });console.log(data);

    const viewProduct = useCallback((id, data) => {
        dispatch(selectedProductActions.ViewProduct({ id: id, data: data }));
        goto(`/store/${data["name"].toLowerCase()}/${id}/details`)
    }, [goto, dispatch]);

    return (
        <section className={ `orderDetails w-full flex flex-col gap-2 lg:mt-25 p-5 text-white h-[580px] overflow-y-scroll` } >
                        
            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.orderTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.id`)}</h3>
                <h4 className="max-sm:text-[14px]">{ selectedOrder?.id}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.selected`)}</h3>
                <h4 className="max-sm:text-[14px]">{ selectedOrder?.orderInfo.selected}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.paymentMethod`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder?.orderInfo.paymentMethod}</h4>
            </section>
                    
            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.pricingTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.price`)}</h3>
                <h4 className="max-sm:text-[14px]">{convertCurrency(rates[selectedCurrency],selectedOrder?.orderInfo.price)} <CurrencyIcon currency={selectedCurrency}/></h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.shipping`)}</h3>
                <h4 className="max-sm:text-[14px]">{convertCurrency(rates[selectedCurrency],selectedOrder?.orderInfo.shipping)} <CurrencyIcon currency={selectedCurrency}/></h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.total`)}</h3>
                <h4 className="max-sm:text-[14px]">{convertCurrency(rates[selectedCurrency],selectedOrder?.orderInfo.total)} <CurrencyIcon currency={selectedCurrency}/></h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.currency`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder?.orderInfo.currency}</h4>
            </section>
                    
            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.dateTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.dateTime`)}</h3>
                <h4 className="max-sm:text-[14px]">{secondsToData(selectedOrder?.date).dateTime}</h4>
            </section>

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.connectionTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.phone`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder?.orderInfo.phone}</h4>
            </section>

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.addressTitle`)}</h2>
            </section>

            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.pinCode`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder?.orderInfo.pinCode}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.address`)}</h3>
                <h4 className="max-sm:text-[14px]">{selectedOrder?.orderInfo.address}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.state`)}</h3>
                <h4 className="max-sm:text-[14px]">{State.getStateByCode(selectedOrder?.orderInfo.state).name}</h4>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h3 className='max-sm:text-[16px]'>{t(`orders.orderDetails.country`)}</h3>
                <h4 className="max-sm:text-[14px]">{Country.getCountryByCode(selectedOrder?.orderInfo.country).name}</h4>
            </section>

            <section className="flex justify-center flex-wrap pt-5">
                <h2 className="max-sm:text-[18px]">{t(`orders.orderDetails.items`)}</h2>
            </section>

            <section>
                {isLoading && <Loading/>}
                {isError && <ListX/>}
                { isSuccess && Object.keys(data).map((id) => <OrderDetailsProductItem key={ id } name={ data[id].name } photos={ data[id].photos } price={ convertCurrency(rates[selectedCurrency], selectedOrder.order[id]?.price) } currency={<CurrencyIcon currency={ selectedCurrency } />} color={ selectedOrder.order[id]?.selectedColor } size={ selectedOrder.order[id]?.selectedSize } amount={ selectedOrder.order[id]?.selectedAmount } onClick={ ()=>viewProduct(id,data[id]) } />)}
            </section>

        </section>
  )
}

export default OrderDetails