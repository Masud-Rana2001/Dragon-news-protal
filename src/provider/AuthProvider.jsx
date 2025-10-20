import {useState,useEffect} from 'react';
import auth from '../Firebase/firebase.config';
import { createUserWithEmailAndPassword ,onAuthStateChanged ,signOut,signInWithEmailAndPassword,updateProfile} from 'firebase/auth';
import AuthContext from '../context/AuthContext';




function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth,email,password)
  };
  const userSignIn = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,password)
  };

  const userLogout = () => {
    return signOut(auth)
  }
  const updateUser = (updaterObj) => {
    return updateProfile(auth.currentUser,updaterObj)
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => {
      unSubscribe()
    }
  },[])

  const authValue = {
    user,
    setUser,
    error,
    setError,
    createUser,
    userLogout,
    userSignIn,
    loading,
    setLoading,
    updateUser,
    
  }

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider