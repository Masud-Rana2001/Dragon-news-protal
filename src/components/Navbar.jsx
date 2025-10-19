import { NavLink } from 'react-router';
import user from '../assets/user.png';
function Navbar() {
  return (
    <div className="flex justify-between items-center">
      <div></div>
      <nav className="flex gap-4">
        <NavLink to="/" >Home</NavLink>
        <NavLink to="/about" >About</NavLink>
        <NavLink to="/career" >Career</NavLink>
      </nav>
      <div className="flex gap-3 text-white">
        <img src={user} alt="user-icon" />
        <button className="bg-primary px-8 py-2">Login</button>
      </div>

    </div>
  )
}

export default Navbar