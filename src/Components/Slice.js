import React from 'react'
import {  createSlice } from '@reduxjs/toolkit'

const Slice = createSlice({
    name : "theme",
    initialState : {modeName : "main", count : 0 , input : 0},
    reducers :{
        setTheme : (state)=>{ return {...state , modeName : state.modeName === "main" ? "sub_main" : "main"}},
        increment : (state)=>{ return {...state , count : state.count + 1}},
        decrement : (state)=>{ return {...state ,  count : state.count > 0 ? state.count - 1 : state.count}},
        reset : (state)=>{ return {...state , count : 0 }},
        setInput : (state,action )=>{ return {...state , input : action.payload}},
        setCount : (state)=>{ return {...state , count : state.count + Number(state.input) , input : 0}}
    }
})

export const {setTheme , increment , decrement , reset ,setInput , setCount } = Slice.actions
export default Slice

