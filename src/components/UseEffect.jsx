import React from 'react'
import {useEffect} from 'react'

const UseEffect = () => {
    useEffect(() => {
        console.log("Component mounted.")
    }, []);
     return (
    <div>Useeffect</div>
  )
}

export default UseEffect;