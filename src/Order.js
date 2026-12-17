import React, { useEffect,useState } from 'react'
import axios from 'axios'
import Paper from '@mui/material/Paper';
import { Box, Typography, TextField, Chip, Divider } from '@mui/material';

const Order=()=> {

    const[order,setOrder]=useState([])

    useEffect(()=>{
        axios.get("http://localhost:5001/add1")
        .then((res)=>setOrder((res.data)))
    },[])


 return (

        <>
        {
          order.map((i)=>{
            return(
              <di>
                <p>{i.Proname}</p>
                <p>{i.Proprice}</p>
                <p>{i.Qty}</p>
              </di>
            )
          })
        }
        
        </>   
 )
}

export default Order
