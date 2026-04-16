import React from 'react'
import SubChild from './SubChild'

const Dummy = ({count}) => {
  return (
    <div>
      This is our counter component.{count}
      <SubChild count={count}/>
    </div>
  )
}

export default Dummy
