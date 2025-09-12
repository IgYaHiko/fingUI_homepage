"use client"
import { SparklesIcon } from 'lucide-react'
import React from 'react'
import CustomRolledUp from './CustomRolledUp'

const Link = () => {
  return (
    <section className='py-20 overflow-x-clip'>
        <div className='container mx-auto'>
            <div className='flex flex-col items-center'>
                 <div className='w-fit border rounded-2xl px-4 py-1 flex items-center gap-2'>
         <SparklesIcon className='fill-[#EEBDE0] stroke-1 text-neutral-800' />
         <span className='font-mono'>Connect with us</span></div>


         <div className='flex flex-col text-2xl md:text-9xl pb-20 font-[poppins] font-medium text-black dark:text-white mt-10 items-center'>
            <CustomRolledUp/>

         </div>

            </div>
        </div>
    </section>
  )
}

export default Link