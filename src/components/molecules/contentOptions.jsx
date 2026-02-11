import React from 'react'
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { currencyActions } from '../../state/client/currency';
import { Coins, Languages } from 'lucide-react';
import { setDocumentLanguageAttributes } from '../../utils/documentLanguage';
import ListBox from '../atoms/inputs/listBox';
import availableCurrencies from '../../data/availableCurrencies.json';
import Dialog from '../atoms/dialog';

function ContentOptions({ open, onClose }) {
  const { t, i18n } = useTranslation();
  const { selected: selectedCurrency, status: { isSuccess } } = useSelector(state => state.currency);
  const dispatch = useDispatch();

  setDocumentLanguageAttributes(i18n.language);
  
  return (
    <Dialog open={ open } onClose={ onClose } title={t(`nav.contentOption.title`)} closeButtonTitle={t(`nav.contentOption.buttons.close`)}>
      <section className='flex gap-2 px-2 items-center text-primary-text'>
        <div className='w-7 h-7 flex items-center'>
          <Languages size={ 20 } strokeWidth={ 2 } />
        </div>
        <ListBox value={ i18n.language } onChange={(selected) => i18n.changeLanguage(selected) } items={ Object.keys(i18n.services.resourceStore.data) } />
      </section>
      <section className='flex gap-2 px-2 items-center text-primary-text'>
        <div className='w-7 h-7 flex items-center'>
          <Coins size={20} strokeWidth={2} /> {/*//$currency error send msg */}
        </div>
        {
          isSuccess ? 
            <ListBox value={ selectedCurrency } onChange={ (selected) => dispatch(currencyActions.SetCurrency({ currency: selected })) } items={ availableCurrencies } />
            :
            <span className='text-error'>{t(`nav.contentOption.errors.currency`)}</span>
        }
      </section>
    </Dialog>
  )
}

export default ContentOptions;