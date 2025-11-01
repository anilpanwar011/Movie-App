import React from 'react'

export default function Header({movieLength}) {
  return (
   <>
    <div className='w-full bg-[black] text-[white] p-[10px] flex justify-between items-center ' >
        <h1 className='text-[22px] font-bold ' > Movie App </h1>
        <h2 className='text-[18px] ' > Total Movies: {movieLength} </h2>
    </div>
   </>
  )
}