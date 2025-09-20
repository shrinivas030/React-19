
import { startTransition, useActionState, useEffect, useRef, useState, useTransition, } from 'react';
import { useFormStatus } from 'react-dom';
import { useNavigate, useNavigation } from 'react-router';




function Userdisplay() {

  const [userdata, setuser] = useState([]);
  const [loading, setloading] = useState(false);
  const navigate=useNavigate()

  useEffect(() => {
    setloading(true)
    data();

  },[])

  const url = "http://localhost:3000/Users"
  async function data() {
    let response = await fetch(url)
    response = await response.json()
    setuser(response)
    setloading(false)

  }

  const deleteu = async (id) => {
    let response = await fetch(url + "/" + id, {
      method: 'DELETE',
    });
    response = await response.json()
    data()
  }

  const editor = (id) => {
    navigate("/edituser/"+id)
    console.log(id);
  }


  return (

    <div>
      {
        !loading ?
          userdata.map((item, index) => (
            <ul key={index}>
              <li>{item.name}</li>
              <li>{item.age}</li>
              <li>{item.email}</li>
              <button onClick={(id) => deleteu(item.id)}>Delete</button>
              <button onClick={(id) => editor(item.id)}>Edit</button>
            </ul>
          )
          )
          : <h1>Loading...</h1>
      
    }

    </div>
  );
}

export default Userdisplay;
