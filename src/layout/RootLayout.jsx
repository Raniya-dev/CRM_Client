import {Outlet} from 'react-router-dom'
import Navbar from '../component/Navbar'

import React from 'react'

function RootLayout() {
  return (
   <>
  

   <main>
    <Outlet/>
   </main>
   
   </>
  )
}

export default RootLayout