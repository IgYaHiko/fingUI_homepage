'use client'

import React from 'react'
import { Skiper58, TextRoll } from "@/components/ui/skiper-ui/rolled-up-text";


const CustomRolledUp = () => {

 const items = [
  {
    name: "LinkedIn",
    href: "/",
    description: "[0]",
  },
  {
    name: "Discord",
    href: "/components",
    description: "[1]",
  },
  {
    name: "Instagram",
    href: "/pricing",
    description: "[2]",
  },
  {
    name: "Facebook",
    href: "/docs/quick-start",
    description: "[3]",
  },
  {
    name: "Dribble",
    href: "/docs/quick-start",
    description: "[3]",
  },

];
  
  return (
    <>
     {
         items.map((data) => (
             <TextRoll key={data.name}>
                {data.name}
             </TextRoll>
         ))
     }
    </>
  )
}

export default CustomRolledUp