import React, { useState } from 'react'

const Addmember = () => {
    const [name, setaddname]=useState();
    const [age, setaddage]=useState();
    const [email, setaddemail]=useState();

    const [errname, setnameerr]=useState('')
    // const [errage, setageerr]= useState('')
    // const [errpassowrd, setpassworderr]= useState('')

    async function handle(){
      console.log(name, age, email);
        const url="http://localhost:3000/Users"
        let response = await fetch(url, {
            method: 'POST',
            body: JSON.stringify({name, age, email}),
        });
        response = await response.json()
        
    }

    const namevali=(e)=>{
      const nvalue= e.target.value
      setaddname(nvalue)
      if(e.target.value.length>5){
        setnameerr("Plese enter the in ")
      }else{
        setnameerr('')
      }
    }

 
  return (
    <div>
      <input type='text' placeholder='Name' onChange={namevali}></input>
      <span>{errname}</span>
       <br></br>
      <br></br>
      <input type='text' placeholder='Age' onChange={ageval}></input>
       <br></br>
       <br></br>
      <input type='text' placeholder='Email' onChange={(e)=>setaddemail(e.target.value)}></input>
       <br></br>
        <br></br>
      <button onClick={handle}>Add Member</button>  
    </div>
  )
}

export default Addmember;
