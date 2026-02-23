import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../../lib/utils'

const inputClasses = cva("placeholder-muted-text focus:outline-none w-full min-h-[40px] border-0 rounded-xl mb-[5%] pr-[5%] pl-[5%] text-primary-text caret-primary-text bg-accent caret-primary-text border-1 border-text-primary")


function Input(props) {
    return (
        <input { ...props } className={ cn(inputClasses(), props.className) } />
    )
}

export default Input