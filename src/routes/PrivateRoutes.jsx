import {useContext} from 'react'
import AuthContext from '../context/AuthContext'
import Loading from '../pages/Loading';
import { Navigate, useLocation } from 'react-router';


function PrivateRoutes({ children }) {

  const location = useLocation();
 
  const { user ,loading} = useContext(AuthContext);
  
  if(loading) return <Loading/>

  if (user && user.email) {
    return children
  }
  return <Navigate to="/auth/login" state={location.pathname}></Navigate>
}

export default PrivateRoutes