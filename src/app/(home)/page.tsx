import React from 'react'
import Layout from './layout'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ComponentsShowcase from './components/ComponentsShowcase'


const  Page = () => {
  return (
   <Layout>
     <Navbar/>
     <Hero/>
     <ComponentsShowcase/>
   </Layout>
  )
}

export default  Page