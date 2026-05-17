import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Protected = ({Comp}) => {
    const naviget=useNavigate()
    const[isLoading,setIsLoading]=useState(true);    

    useEffect(()=>{
          const checkAuth=()=>{
             const isTrainer=sessionStorage.getItem("isTrainer");

             if(isTrainer === "true"){
                setIsLoading(false);
             }else{
                naviget("/trainerLogin")
             }
          }

          const timer=setTimeout(()=>{
            checkAuth();
          },300);
          return ()=>clearTimeout(timer);
    },[naviget])

    if(isLoading){
        return(
            <div className='loader'></div>
        )
    }

  return <Comp/>
    
  
}

export default Protected