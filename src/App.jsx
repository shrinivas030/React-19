
import { Suspense, use, useActionState, useReducer } from 'react';
import './App.css'

const fetchdata=()=>fetch('https://dummyjson.com/users').then((response)=>response.json())
const useResource=fetchdata()

function App() {
 
  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}></Suspense>
      <User useResource={useResource}></User>
    </div>
  );
}

export default App;

const User=()=>{
  const userData=use(useResource);

  return(
    <div>
    <h1>Usre data</h1>
    {
      userData?.users.map((user, index)=>(
        <h1 key={index}>{user.firstName}</h1>
      ))

    }
    </div>
  )
}