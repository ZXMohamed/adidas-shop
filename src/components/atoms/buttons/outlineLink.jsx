import React from 'react'
import { Link } from "react-router";

function OutlineLink({ to, title, className }) {
  return (
    <Link to={ to } className={'text-[18px] border-2 border-muted text-primary-text font-black text-center px-[40px] py-[15px] bg-transparent no-underline hover:bg-bg ' + (className? className : "")} >{title}</Link>
  )
}

export default OutlineLink