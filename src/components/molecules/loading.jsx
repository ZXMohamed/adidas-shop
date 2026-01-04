import React from 'react'
import { Spinner } from "reactstrap";


function Loading() {
  return (
    <section className=" mb-auto">
        <Spinner color="primary" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="secondary" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="success" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="danger" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="warning" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="info" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="light" className="m-5" type="grow">Loading...</Spinner>
        <Spinner color="dark" className="m-5" type="grow">Loading...</Spinner>

    </section>
  )
}

export default Loading