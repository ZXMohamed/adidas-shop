import { cva } from 'class-variance-authority';
import React from 'react'
import { Link } from "react-router";
import { cn } from '../../../lib/utils';

const outlineLinkClasses = cva("text-[18px] border-2 border-muted text-primary-text font-black text-center px-[40px] py-[15px] bg-transparent no-underline hover:bg-bg")

function OutlineLink({ to, title, className }) {

  return (
    <Link to={ to } className={ cn(outlineLinkClasses(), className) } >{ title }</Link>
  )
}

export default OutlineLink