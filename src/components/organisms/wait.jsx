import React from 'react'
import Loading from '../atoms/loading'

function Wait() {
  return (
    <section id="wating" className="waiting" >
      please waite ...
      <Loading/>
    </section >
  )
}

export default Wait