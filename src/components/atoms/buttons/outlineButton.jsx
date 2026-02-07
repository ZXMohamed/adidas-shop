import React from 'react'

function OutlineButton(props) {
  return (
    <button {...props} className={'text-[18px] border-2 border-muted text-primary-text font-black text-center px-[40px] py-[15px] bg-transparent no-underline hover:bg-bg ' + (props.className??"")}>{ props.title }</button>
  )
}

export default OutlineButton