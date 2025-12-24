import {NavLink}from'react-router-dom';
const Navbar=()=>{
    return(
        <nav className='navbar' >
            <NavLink to="/home">Home</NavLink>
            <NavLink to ="/aboutUs">About us</NavLink>
            <NavLink to ="/todos">Todos</NavLink> 
        </nav>
    );
}
export default Navbar;