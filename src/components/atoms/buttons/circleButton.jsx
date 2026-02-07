import { Button } from '@headlessui/react'
import React from 'react'

function CircleButton(props) {
    return (
        <Button { ...props } className={ `rounded-full w-7.5 h-7.5 cursor-pointer flex justify-center items-center border-0 ${props?.className ? props.className : ""}` } >
            { props.children }
        </Button>
  )
}

export default CircleButton