import React from 'react'
import Layout from './layout'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ComponentsShowcase from './components/ComponentsShowcase'
import ButtonShowcase from './components/ButtonShowcase'


const  Page = () => {
  return (
   <Layout>
     <Navbar/>
     <Hero/>
     <ComponentsShowcase/>
     <ButtonShowcase/>
   </Layout>
  )
}

export default  Page