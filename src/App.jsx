import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";
import FormValidation from "./components/form_validation/FormValidation.jsx";
import Index from './components/Index.jsx';

function App() {

  return (
    <>
<BrowserRouter basename="/practice">
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/form_validation" element={<FormValidation />} />
    </Routes>
  </BrowserRouter>,
    </>
  )
}

export default App
