import React from 'react'
import { configureStore  } from '@reduxjs/toolkit'

import Slice from './Slice'



const Store = configureStore({
    
    reducer : {theme : Slice.reducer}
})

export default Store