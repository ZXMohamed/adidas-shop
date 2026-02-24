import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import Button from '../atoms/buttons/button';
import { cn } from '../../lib/utils';


function FormNavigateButtons({ form="", step, totalSteps, onNavigate = () => { }, disabled, submitTitle="", className="" }) {

  const { t } = useTranslation();

  const [showSubmit, setShowSubmit] = useState(totalSteps == step ? true : false);    

  const nextStep = () => {
      if(step < totalSteps) onNavigate(step + 1);
      if(step + 1 >= totalSteps) setShowSubmit(true);
  }

  const prevStep = () => {
      if(step > 1) onNavigate(step - 1);
      if(step <= totalSteps) setShowSubmit(false);
  }

  return (
    <section className={ cn("w-full gap-x-5 flex justify-end ", className) }>
      { totalSteps > 1 && <Button onClick={ prevStep } disabled={disabled}>{ t(`formNavigateButtons.previous.title`) }</Button> }
      { !showSubmit && <Button onClick={ nextStep } disabled={ disabled }>{ t(`formNavigateButtons.next.title`) }</Button> }
      { showSubmit && <Button type="submit" form={ form } disabled={ disabled }>{ submitTitle }</Button> }
    </section>
  )
}

export default FormNavigateButtons;