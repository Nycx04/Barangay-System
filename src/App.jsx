import './App.css'
import {Routes, Route} from "react-router-dom";
import Login from './Pages/Resident/Login';
import Layout from './Layout/Layout';
import Dashboard from './Pages/Resident/Dashboard';

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route element={<Layout/>}>
        <Route path='/Dashboard' element={<Dashboard/>}></Route>
        </Route>
      </Routes>
    </>
  )
}

export default App
