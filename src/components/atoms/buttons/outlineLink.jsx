import React from 'react'
import { Link } from "react-router";

function OutlineLink({to, title}) {
  return (
    <section className="newproductseemore">
        <Link to={to} >{title}</Link>
    </section>
  )
}

export default OutlineLink