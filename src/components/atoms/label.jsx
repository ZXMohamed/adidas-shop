import React from 'react'
import { AlertCircle } from 'lucide-react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const LabelClasses = cva("p-5 rounded-2xl text-white flex flex-col gap-2");

function Label({ title, message, className }) {
  return (
    <div className={ cn(LabelClasses(), className) } >
      <div className='flex gap-2 sm:text-[18px]'>  
        <AlertCircle /> {title}
      </div>
      <hr className='bg-white' />
      <span className='max-sm:text-[14px]'>
        { message }
      </span>
    </div>
  )
}

export default Label