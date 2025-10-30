import React from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import AppointmentForm from "./AppointmentForm";

function App(){
  return(
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/'
        element={
          <>
          <AppointmentForm/>
          </>
        }>

        </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App