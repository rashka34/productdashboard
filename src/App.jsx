import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboardProduct";

import HomePage from "./components/Home";


function App(){
  return (
    
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>
  )
}

export default App