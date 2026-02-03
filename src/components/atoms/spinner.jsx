import React from 'react'

function Spinner({ size = 20, stroke = 2, color = "info" }) {

  return (
    <div className="flex justify-center">
      <div className={ `border-t-transparent! rounded-full animate-spin` } style={ { width: size, height: size, borderWidth: stroke, borderColor: `var(--color-${color})` } }/>
    </div>
  )
}

export default Spinner