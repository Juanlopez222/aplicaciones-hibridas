import { Link } from "react-router-dom"


function Navbar() {
    return (
        <nav className="flex gap-4">
            <Link to="/">Home</Link>     
            <Link to="/users">Usuarios</Link> 
            <Link to="/photos">Fotos</Link>
        </nav>    

    )    
}
export default Navbar
    