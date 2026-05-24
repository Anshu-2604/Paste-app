import React from "react";
import { Link, NavLink } from "react-router-dom";
import './Navbar.css'
function Navbar(){
    return( 
    <div className="Navbar">
        <ul>
            <NavLink to={`/`} className={'ul-items'}>Home</NavLink>
            <NavLink to={'/paste'} className={'ul-items'}>Pastes</NavLink>
        </ul>
    </div>
    )
}
export default Navbar