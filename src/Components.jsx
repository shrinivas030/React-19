import { useEffect } from "react";



function Components({data,counter}) 
    {
        const other=()=>{
            console.log("other");
        }

        function callOnce() {
            console.log("cosoling");
        }

        useEffect(()=>{
            other();
        },[counter, data])


        useEffect(()=>{
            callOnce();
          },[data])
        
          
        return (

            <div>
                <h1>Data called: {data}</h1>
               <h1>Counter called: {counter}</h1>
            </div>

        );


    }

    export default Components;