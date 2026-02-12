import React from 'react'

function Select(props) {
  return (
    <select {...props} className={ 'appearance-none placeholder-muted-text focus:outline-none w-full min-h-[30px] sm:min-h-[40px] border-0 rounded-lg sm:rounded-xl px-[20px] text-primary-text caret-primary-text bg-accent caret-primary-text border-1 border-text-primary max-sm:text-[14px] ' + (props.className??"")}>
        {props.children}
    </select>
  )
}

export default Select