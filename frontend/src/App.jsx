import React from "react"
import {BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './components/home/Home'
import Courses from "./components/courses/Courses"
import Signup from "./components/Signup"

const App = () => {
  return (
    <>
      
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/course" element={<Courses/>}/>
        <Route path="/signup" element={<Signup/>}/>
        
      </Routes>
    </>
  )
}

export default App