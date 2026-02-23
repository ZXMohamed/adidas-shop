import React from 'react'
import { Button } from '@headlessui/react'
import { cva } from 'class-variance-authority'
import { cn } from '../../../lib/utils'

const circleButtonClasses = cva("rounded-full w-7.5 h-7.5 cursor-pointer flex justify-center items-center border-0")

function CircleButton(props) {
    return (
      <Button { ...props } className={ cn(circleButtonClasses(), props.className) } >{ props.children }</Button>
  )
}

export default CircleButton