import React from 'react'

const Button = ({
    disabled,
    childerns,
    onclick
}) => {

  return (
    //better way to conditional render using clx, cx external libraries
    <span onclick={onclick}  className={`text-white py-5 px-20 text-xl cursor-pointer rounded-2xl ${disabled? "bg-blue-200" : "bg-green-400"}`}>
        {childerns}
    </span>
  )
}

export default Button