import { useState } from "react"

const useHide = () => {
    const [show, setshow] = useState(true)
    
    function hider(){
        setshow(!show)
    }
    return [show, hider]
    // function hider(e) {
    //     if (typeof e !== "boolean") {
    //         setshow(!show)
    //     }
    //     else {
    //         setshow(e)
    //     }
    // }
    // return [show, hider]

}

export default useHide