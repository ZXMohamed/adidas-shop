import React from 'react'
import Spinner from './spinner'
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';


const LabelClasses = cva("flex items-center justify-center gap-4");

function Loading(props) {

  return (
    <div { ...props } className={ cn(LabelClasses(), props.className) } >
      <Spinner size={40} stroke={5} color="pink"/>
      <Spinner size={40} stroke={5} color="cyan" />
      <Spinner size={40} stroke={5} color="orange" />
      <Spinner size={40} stroke={5} color="violet" />
    </div>
  )
}

export default Loading