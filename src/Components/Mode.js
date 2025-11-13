import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setTheme , increment , decrement , reset , setInput , setCount } from './Slice'

const Mode = () => {

    const themeName = useSelector((state)=>{ return state.theme.modeName })
    const updatedCount = useSelector((state)=>{ return state.theme.count })
    const inputCount = useSelector((state)=>{ return state.theme.input })
    const dispatch = useDispatch()

  return (
    <>
     <h1>ThemeName : {themeName}</h1>
     <input type="number" value={inputCount} onChange={(e)=>{dispatch(setInput(e.target.value))}}/>
     <h2>Count : {updatedCount}</h2>
     <button onClick={()=>{dispatch(setTheme())}}>ChangeMode</button>
     <button onClick={()=>{dispatch(increment())}}>Increment</button>
     <button onClick={()=>{dispatch(decrement())}}>Decrement</button>
     <button onClick={()=>{dispatch(reset())}}>Reset</button>
     <button onClick={()=>{dispatch(setCount())}}>Custom Increment</button>

    </>
  )
}

export default Mode