import React, { useState } from 'react'
import Input from './input'
import { Eye, EyeClosed } from 'lucide-react';

function PasswordInput(props) {
  const [showPassword, setShowPassword] = useState(true);
  return (
    <section className="h-[37px] relative top-0 mb-[5%] w-full">
      <i onClick={ () => { setShowPassword(!showPassword) } } className='absolute top-[22%] ltr:right-[4%] rtl:left-[4%] rounded-full cursor-pointer font-symbols selection:bg-transparent' >
        {
          showPassword ?
            <Eye size={ 24 } strokeWidth={ 2 } className='text-primary-text' />
            :
            <EyeClosed size={ 24 } strokeWidth={ 2 } className='text-primary-text' />
        }
      </i>
      <Input type={ showPassword ? "password" : "text" } {...props} />
    </section>
  )
}

export default PasswordInput