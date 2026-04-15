import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Login from "./components/Login";
import DashBoard from "./components/DashBoard";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="DashBoard" element={<DashBoard/>}/>
      </Routes>
      </BrowserRouter>
  );
}
export default App