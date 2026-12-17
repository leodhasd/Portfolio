import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Ecom = () => {
    const[name,setName]=useState({Proname:'',Proprice:'',Qty:""})

    

    
    const handle=(e)=>{
         setName({...name,[e.target.name]:e.target.value})
    }



    const addItems= ()=>{
        axios.post('http://localhost:5001/add1',name)
        console.log(name)
        
    }
  return (
    <div>
      <input  onChange={handle} placeholder='Enter your Id' name='Proid'/>
      <input  onChange={handle} placeholder='Enter your Proname' name='Proname'/>
      <input onChange={handle} placeholder='Enter your Proprice' name='Proprice'/>
      <input onChange={handle} placeholder='Enter your Qty' name='Qty'/>
      <button onClick={addItems}>POST</button>
    </div>
  )
}

export default Ecom
