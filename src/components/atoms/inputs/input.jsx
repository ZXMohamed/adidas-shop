import React from 'react'

function Input(props) {
    return (
        <input { ...props } className={"placeholder-muted-text focus:outline-none w-full min-h-[40px] border-0 rounded-xl mb-[5%] pr-[5%] pl-[5%] text-primary-text caret-primary-text bg-accent caret-primary-text border-1 border-text-primary " + props.className} />
    )
}

export default Input