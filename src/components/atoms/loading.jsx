import React from 'react'
import Spinner from './spinner'
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';


const LabelClasses = cva("flex items-center justify-center gap-4");

function Loading(props) {

  return (
    <div { ...props } className={ cn(LabelClasses(), props.className) } >
      <Spinner size={40} stroke={5} color="info"/>
      <Spinner size={40} stroke={5} color="success" />
      <Spinner size={40} stroke={5} color="error" />
      <Spinner size={40} stroke={5} color="rate" />
      <Spinner size={40} stroke={5} color="secondary" />
      <Spinner size={40} stroke={5} color="stock" />
    </div>
  )
}

export default Loading