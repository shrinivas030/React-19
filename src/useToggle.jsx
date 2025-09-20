import React from 'react'
import { useState } from 'react'

const useToggle = (defaultval) => {
    const [value, setValue] = useState(defaultval)
function toggle(val){
    if(typeof val !=="boolean"){
        console.log("if")
        setValue(!value)
    }
    else{
        console.log("else")
        setValue(val)
    }

}
return [value, toggle]

}

export default useToggle
