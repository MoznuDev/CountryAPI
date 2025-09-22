import React from 'react'

const Card = ({text, className}) => {
  return (
    <>
    <div className={` px-4 bg-black ${className}`}>{text}</div>
    </>
  )
}

export default Card