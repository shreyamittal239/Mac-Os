import { useState } from 'react'
import "./assets/app.scss";
import Dock from './components/Dock';
import Nav from './components/Nav';
import Github from './components/windows/Github';


function App() {
 
  return (
   <main>
    
    <Nav/>
  
    <Dock/>
    <Github></Github>
    
   </main>
  )
}

export default App
