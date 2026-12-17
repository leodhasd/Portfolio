import React, { useState } from 'react'
import axios from 'axios'

const Log = () => {
    const[num,setNum]=useState([ 
      sessionStorage.getItem("id" || ""),
      sessionStorage.getItem("name" || ""),
      sessionStorage.getItem("price" || ""),
     

    ])

    const handlechange =(e)=>{
      
      setNum({...num,[e.target.value]:e.target.value})

      sessionStorage.setItem(e.target.name,e.target.value)
    }

  const postData=()=>{
    axios.post('http://localhost:5000/addPost',num)
  }
  return (
    <div>
      <form onSubmit={postData}>
          <input name='id' onChange={handlechange} value={num.id} placeholder='Enter your id'/>
          <input name='name' onChange={handlechange} value={num.name} placeholder='Enter your name'/>
          <input name='price' onChange={handlechange} value={num.price} placeholder='Enter your price'/>
          <button type='submit'>Post</button>
      </form>
    </div>
  )
}

export default Log
