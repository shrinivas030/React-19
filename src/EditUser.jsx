import { useState,useEffect } from "react";
import { useNavigate, useParams } from "react-router";

const EditUser=()=>{
    const {id}=useParams();

    const [name, setaddname]=useState('');
    const [age, setaddage]=useState('');
    const [email, setaddemail]=useState('');
    
   const navigate=useNavigate()

    useEffect(() => {
        edituser()
    },[])

        const url = "http://localhost:3000/Users/"+id

    const edituser=async()=>{
        
        let response = await fetch(url);
        response = await response.json();
        console.log(response)
        setaddname(response.name)
        setaddage(response.age)
        setaddemail(response.email)

    }

    const onedituser=async()=>{
         let response = await fetch(url, {
            method: 'PUT',
            body: JSON.stringify({name, age, email}),
        });
        response = await response.json()
        if(response){
            navigate('/userdisplay')
        }
    }

    return(
        <div> 
      <input type='text' placeholder='Name' value={name} onChange={(event)=>setaddname(event.target.value)} ></input>
      <br></br><br></br>
      <input type='text' placeholder='Age' value={age} onChange={(event)=>setaddage(event.target.value)}></input>
      <br></br><br></br>
      <input type='text' placeholder='Email' value={email} onChange={(event)=>setaddemail(event.target.value)}></input>
      <br></br><br></br>
      <button onClick={onedituser}>Add Member</button> 
        </div>
    )
}

export default EditUser;