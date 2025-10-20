import { useContext } from 'react';
import { NavLink } from 'react-router';
import userIcon from '../assets/user.png';
import AuthContext from '../context/AuthContext';




function Navbar() {
  const { user, userLogout, setError } = useContext(AuthContext);
  

  const handleLogOut = () => {
    userLogout().then(() => {
           alert("Sign-out successful.")
      })
      .catch((error) => {
        // An error happened.
        setError(error)
     });
  };

  
  return (
    <div className="flex justify-between items-center">
      <div>{user && user.displayName }</div>
      <nav className="flex gap-4">
        <NavLink to="/" >Home</NavLink>
        <NavLink to="/about" >About</NavLink>
        <NavLink to="/career" >Career</NavLink>
      </nav>
      <div className="flex gap-3 text-white">
        <img className='w-12 rounded-full' src={ user ? user.photoURL: userIcon} alt="user-icon" />

        {user ? (
          <button onClick={handleLogOut} className="bg-primary px-8 py-2">LogOut</button>
        ) : (
          <NavLink to="/auth/login" className="bg-primary px-8 py-2">Login</NavLink>
            
    )}


      </div>

    </div>
  )
}

export default Navbar