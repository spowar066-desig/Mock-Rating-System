import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Project/Home'
import Sql from './Project/Sql'
import WebTech from './Project/WebTech'
import Navbar from './Project/Navbar'
import Java from './Project/Java'

import Python from './Project/Python'
import TrainerLogin from './Project/TrainerLogin'
import TrainerRegister from './Project/TrainerRegister'
import Testing from './Project/Testing'
import './App.css'
// import StudentForm from './Project/StudentForm'
import Reacts from './Project/Reacts'
import Protected from './Project/Protected'
import DataRead from './Project/DataRead'
import DataHome from './Project/DataHome'
import DataCreate from './Project/DataCreate'
import DataUpdate from './Project/DataUpdate'
import StudentDetails from './Project/StudentDetails'


const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/sql" element={<Sql/>} />
        <Route path="/reacts" element={<Reacts/>} />
        <Route path="/webtech" element={<WebTech/>} />
        <Route path="/java" element={<Java/>} />
        <Route path="/python" element={<Python/>} />
         <Route path="/trainerLogin" element={<TrainerLogin/>} />
          <Route path="/trainerRegister" element={<TrainerRegister/>} />
          <Route path='/testing'   element={<Testing/>}/>
              <Route path='/studentdetails/:id'   element={<StudentDetails/>}/>
               <Route path='/dataread/:id'   element={<Protected Comp={DataRead}/>}/>
                <Route path='/dataHome'   element={<Protected Comp={DataHome}/>}/>
                <Route path='/datacreate'   element={<Protected Comp={DataCreate}/>} />

                 <Route path='/dataupdate/:id'   element={<Protected Comp={DataUpdate}/>} />
                

       </Routes>
    </BrowserRouter>
  )
}

export default App






// npx json-server --watch src/trainer.json --port=5000;
//npx json-server --watch src/student.json --port=5001;