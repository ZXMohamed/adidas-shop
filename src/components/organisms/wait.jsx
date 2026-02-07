import React from 'react'
import Loading from '../atoms/loading'
import { useTranslation } from 'react-i18next'

function Wait() {

  const { t } = useTranslation();

  return (
    <section className="fixed inset-0 z-[5] flex items-center justify-center flex-col gap-y-5 bg-black/70 text-[20px] text-white" >
      {t(`signUp.wait.title`)}
      <Loading/>
    </section >
  )
}

export default Wait