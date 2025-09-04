'use client'

import Image from 'next/image'
import React from 'react'
import { LOGO } from '../../../../public/assets/images/images'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Blocks, Code2, FileCode, GitBranch, HandPlatter, Moon } from 'lucide-react'
import {BsDiscord} from 'react-icons/bs'
import { ExpandedTabs } from '@/components/ui/expanded-tabs'
import ThemeToggleButton from '@/components/ui/theme-toggle-button'
import { useTheme } from 'next-themes'
const Navbar = () => {
    const  option = [
           {
             title: "Docs",
             icon: FileCode
           },
           {
             title: "Components",
             icon: Code2
           },
           {
             title: "Color",
             icon: HandPlatter
           },
           {
             title: "Themes",
             icon: Moon
           },
            {
             title: "Block",
             icon: Blocks
           }
    ]
 const {theme} = useTheme()
  return (
    <section className='py-3 sticky top-0 z-50'>
       <div className='container px-4 md:px-10 lg:px-2 mx-auto'>
          <div className='flex items-center justify-between rounded-full px-4 md:px-0'>
             <div className='flex items-center gap-2'>
                <Image
                 alt='logo'
                 src={theme === 'dark' ? LOGO.DARK_LOGO : LOGO.LIGHT_LOGO}
                 className='w-10 h-10 object-contain'
                />
                <span className='font-mono'>FingUI.</span>
             </div>

             <div className='gap-5 hidden md:block'>
               {/*  later add  */}
               <ExpandedTabs
                 tabs={option}
                 className='mt-2 font-mono'
               />
             </div>



             <div>
                <div className='flex items-center gap-2'>
                   <Button variant={"ghost"} className='py-2 px-3' >
                      <Link
                       href={"/#"}
                      >
                        <GitBranch className='size-4' />
                      </Link>
                   </Button>
                   <Button variant={"ghost"} className='py-2 px-3' >
                      <Link
                       href={"/#"}
                      >
                       <BsDiscord className='size-4' />
                      </Link>
                   </Button>
                   <ThemeToggleButton
                    variant='circle-blur'
                   />

                   
                </div>
             </div>
          </div>
       </div>
    </section>
  )
}

export default Navbar