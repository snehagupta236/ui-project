import React from 'react'
import Lefttext from './Lefttext'
import Righttext from './righttext'

const Page1context = (props) => {
  console.log(props);
  return (
    <div className='pb-16 pt-6  flex items-center gap-10 h-[90vh]  px-18'>
      <Lefttext />
      <Righttext  users={props.users}/>
    </div>
  )
}

export default Page1context