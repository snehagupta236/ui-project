import React from 'react'
import Rightcard from './Rightcard'

const Righttext = (props) => {

  console.log(props);
  
  return (
    <div id='right' className='h-full overflow-x-auto rounded-4xl flex flex-nowrap gap-10 p-4 w-2/3'>
      {props.users.map(function(elem,idx){
        return <Rightcard  color={elem.color} key={idx} id={idx} img={elem.img} tag={elem.tag}/>
      })}
      
    </div>
    
  )
}

export default Righttext