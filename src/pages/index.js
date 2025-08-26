import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function Home() {
  const api = 'http://localhost:8080/auth/signup'
  const [data , setData] = useState(null);


  const fetchdata = async () =>{
    try{
      const res = await axios.post(api)
      setData(res.data)
      console.log('API Response:', res.data) 
    }
    catch(error){
      console.log('API Error:', error.message)
      if (error.response) {
        console.log('Error status:', error.response.status)
        console.log('Error data:', error.response.data)
      }
    }
  }
  useEffect(()=>{
    fetchdata()
  },[])


  return (
    <div>
      hi
    </div>
  );
}
