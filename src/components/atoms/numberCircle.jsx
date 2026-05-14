import React from 'react'
import { cn } from '../../lib/utils'

function NumberCircle({ value, className }) {
  return (
    <div className=" w-[100px] h-[100px] max-sm:w-[70px] max-sm:h-[70px] rounded-full bg-secondary flex justify-center items-center mb-[20px] " >
        <div className=" w-[80%] h-[80%] rounded-full bg-accent flex justify-center items-center transition-[filter] duration-[2000ms] " >
        <div className={ cn("w-[80%] h-[80%] rounded-full bg-secondary flex justify-center items-center text-[16px] sm:text-[28px] text-primary-text font-number font-bold", className) }>
                { value }
            </div>
        </div>
    </div>
  )
}

export default NumberCircle