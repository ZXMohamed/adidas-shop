import React, { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { currencyActions } from '../../state/client/currency';
import { Coins, Languages } from 'lucide-react';
import ListBox from '../atoms/inputs/listBox';
import availableCurrencies from '../../data/availableCurrencies.json';
import Dialog from '../atoms/dialog';
import useConvertCurrency from '../../hooks/useConvertCurrency';

const ContentOptions = ({ open, onClose }) => {

  const { t } = useTranslation();

  return (
    <Dialog open={ open } onClose={ onClose } title={ t(`nav.contentOption.title`) } closeButtonTitle={ t(`nav.contentOption.buttons.close`) }>
      <SelectLanguage/>
      <SelectCurrency/>
    </Dialog>
  )
}

export default ContentOptions;

function SelectLanguage() {

  const { i18n } = useTranslation();
  const languages = useMemo(() => Object.keys(i18n.services.resourceStore.data), [i18n.services.resourceStore.data]);
  const onChangeLanguage = useCallback((selected) => { i18n.changeLanguage(selected) }, [i18n]);

  return (
    <section className='contentOption'>
      <div className='contentOptionIcon'><Languages size={ 20 } strokeWidth={ 2 } /></div>
      <ListBox value={ i18n.language } onChange={onChangeLanguage } items={ languages  } />
    </section>
  )
}

function SelectCurrency() {
  const { t } = useTranslation();

  const { status: { isSuccess }, currency: selectedCurrency } = useConvertCurrency();
  const dispatch = useDispatch();
  const onChangeCurrency = useCallback((selected) => { dispatch(currencyActions.SetCurrency({ currency: selected })) }, [dispatch]);

  return (
    <section className='contentOption'>
      <div className='contentOptionIcon'><Coins size={20} strokeWidth={2} /></div>
      {
        isSuccess ? 
          <ListBox value={ selectedCurrency } onChange={ onChangeCurrency } items={ availableCurrencies } />
          :
          <span className='text-error'>{t(`nav.contentOption.errors.currency`)}</span>
      }
    </section>
  )
}
