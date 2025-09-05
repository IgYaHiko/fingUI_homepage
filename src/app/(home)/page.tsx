import React from 'react'
import Layout from './layout'
import Navbar from './components/Navbar'
import Hero from './components/Hero'


const  Page = () => {
  return (
   <Layout>
     <Navbar/>
     <Hero/>
   </Layout>
  )
}

export default  Page