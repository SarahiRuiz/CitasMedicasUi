
import NavBar from './Elements/NavBar'
import { Outlet } from "react-router";

function App() {

  return (
    <div >
      <NavBar/>      
      <Outlet/>
    </div>
  )
}

export default App
