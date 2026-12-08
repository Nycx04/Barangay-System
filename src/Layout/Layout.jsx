import {Outlet} from "react-router-dom";
import Sidebar from "./Sidebar";
import './Layout.css';

function Layout () {
    return(
     <div className="Parent-box">

        <div className="sidebar">
            <Sidebar/>
        </div>
        
     <main className="outlet">
        <Outlet/>
     </main>
     
     </div>
    )
}

export default Layout