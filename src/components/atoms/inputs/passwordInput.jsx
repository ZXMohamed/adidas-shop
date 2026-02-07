import React, { useState } from 'react'
import Input from './input'
import { Eye, EyeClosed } from 'lucide-react';

function PasswordInput(props) {
  const [showPassword, setShowPassword] = useState(true);
  return (
    <section className={"h-[37px] relative my-[15px] w-full " + (props.className ?? "")} >
      <i className='absolute top-[15%] lg:top-[22%] ltr:right-[20px] rtl:left-[20px] rounded-full cursor-pointer font-symbols selection:bg-transparent' onClick={ () => { setShowPassword(!showPassword) } }>{ showPassword ? <Eye strokeWidth={2} className='text-primary-text size-[18px] sm:size-[24px]'/> : <EyeClosed strokeWidth={2} className='text-primary-text size-[18px] sm:size-[24px]'/> }</i>
      <Input type={ showPassword ? "password" : "text" } { ...props } className={ props.inputClassName ?? "" } />
    </section>
  )
}

export default PasswordInput