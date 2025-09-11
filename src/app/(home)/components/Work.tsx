"use client"

import { SparklesIcon } from 'lucide-react'
import React from 'react'
import CustomCaro from './CustomCaro'

const Work = () => {
  return (
    <section className='py-20 overflow-x-clip '>
        <div className='container mx-auto'>
            <div className='flex flex-col items-center gap-y-5'>
               <div className='w-fit border rounded-2xl px-4 py-1 flex items-center gap-2'>
         <SparklesIcon className='fill-[#EEBDE0] stroke-1 text-neutral-800' />
         <span className='font-mono'>How it work</span></div>

         <div className='flex flex-col items-center'>
             <span className='font-[poppins] capitalize text-center md:text-6xl font-black'>
                Simple Process, {" "}
                <span className='dark:text-amber-200 text-amber-300'>
                   beautiful
                </span>
                result
             </span>
             <p className='font-mono'>Customize components just like you want with {" "}
                <span className='text-blue-400'>tailwind_css.</span>
             </p>
         
         </div>
      <CustomCaro/>
       
            </div>
        </div>
    </section>
  )
}

export default Work