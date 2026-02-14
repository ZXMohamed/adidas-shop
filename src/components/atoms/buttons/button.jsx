import React from 'react'
import {Button as ButtonComponent} from "@headlessui/react"

function Button(props) {
  return (
    <ButtonComponent { ...props } className={ "cursor-pointer px-10 py-2 bg-secondary hover:bg-muted animateFast rounded-xl border-0 text-primary-text max-sm:text-[14px] " + (props?.className ? props.className : "") } >{ props.children}</ButtonComponent>
  )
}

export default Button