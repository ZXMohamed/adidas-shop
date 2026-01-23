import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';

function FormNavigateButtons({ form, step, totalSteps, onNavigate = () => { }, disabled, submitTitle }) {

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
    <section className="controlbuttoncon">
      { totalSteps > 1 && <button className="controlbutton" onClick={ prevStep } disabled={disabled}>{ t(`formNavigateButtons.previous.title`) }</button> }
      { !showSubmit && <button className="controlbutton" onClick={ nextStep } disabled={ disabled }>{ t(`formNavigateButtons.next.title`) }</button> }
      { showSubmit && <button type="submit" className="controlbutton" form={ form } disabled={ disabled }>{ submitTitle }</button> }
    </section>
  )
}

export default FormNavigateButtons;