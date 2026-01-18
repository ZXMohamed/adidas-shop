import React from 'react'
import Navbar from '../organisms/navbar'
import Footer from '../organisms/footer'

function PageLayout({children}) {
    return (
      <>
        <Navbar />
        { children }
        <Footer/>
      </>
    )
}

export default PageLayout