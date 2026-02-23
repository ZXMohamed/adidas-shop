import React from 'react'
import {Button as ButtonComponent} from "@headlessui/react"
import { cva } from 'class-variance-authority'
import { cn } from '../../../lib/utils'

const buttonClasses = cva("cursor-pointer px-10 py-2 bg-secondary hover:bg-muted animateFast rounded-lg border-0 text-primary-text")

function Button(props) {
  return (
    <ButtonComponent { ...props } className={ cn(buttonClasses(), props.className) } >{ props.children}</ButtonComponent>
  )
}

export default Button