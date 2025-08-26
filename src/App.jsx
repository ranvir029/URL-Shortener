import React from 'react'
import Url from './pages/Url'
import NavBar from './components/NavBar'
import './index.css'
import { Header } from './components/Header'

const App = () => {
  return (
    <div className='min-h-screen w-full bg-white'>
      <NavBar/>
      <Header/>
      <Url/>
   
    </div>
  )
}

export default App