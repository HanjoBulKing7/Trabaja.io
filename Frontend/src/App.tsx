import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import React from 'react'
import Login from "./pages/Login";

function App() {
  return (
    <React.Fragment>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ <Login/> }  />
        </Routes>
      </BrowserRouter>
    </React.Fragment>
  );
}

export default App;