import React from 'react'
import { Button, Input, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap'
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { currencyActions } from '../../../state/client/currency';
import { Coins, Languages } from 'lucide-react';
import { setDocumentLanguageAttributes } from '../../../utils/documentLanguage';

function ContentOptions({ open, onClose }) {
  const { i18n } = useTranslation();
  const { rates, selected } = useSelector(state => state.currency);
  const dispatch = useDispatch();

  setDocumentLanguageAttributes(i18n.language);
  
  return (
    <article>
      <Modal isOpen={ open } >
        <ModalHeader>Content options</ModalHeader>
        <ModalBody>
          <section style={{display:"flex",gap:10}}>
            <Languages size={16} strokeWidth={3} />  
            <Input className="mb-3" type="select" onChange={ (e) => i18n.changeLanguage(e.target.value) } value={ i18n.language }>
              { Object.keys(i18n.services.resourceStore.data).map((lang) => <option key={ lang } value={ lang }>{ lang }</option>) }
            </Input>
          </section>
          <section style={{display:"flex",gap:10}}>
            <Coins size={16} strokeWidth={3} /> {/*//$currency error send msg */}
            <Input className="mb-3" type="select" onChange={ (e) => dispatch(currencyActions.SetCurrency({ currency: e.target.value })) } value={ selected }>
              { Object.keys(rates).map((currency) => <option key={ currency } value={ currency }>{ currency }</option>) }
            </Input>
          </section>
        </ModalBody>
        <ModalFooter>
          <Button color="danger" onClick={ onClose }>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </article>
  )
}

export default ContentOptions