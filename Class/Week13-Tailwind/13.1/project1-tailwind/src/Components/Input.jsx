import React from 'react'

// you  can't pas ref word as prop as it is a reserved keyword  (ig )

export const Input = ({
    onclick,
    type,
    placeholder
}) => {
  return (
    <span onclick={onclick}  className={`text-white py-2 px-2 text-xl cursor-pointer rounded-2xl bg-blue-500`}>
        <input type={type} placeholder={placeholder} className='outline-none' />
    </span>
  )
}
