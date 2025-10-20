import { useContext } from 'react';
import { Link,useNavigate } from "react-router";
import AuthContext from '../context/AuthContext';



const Registration = () => {
  const { createUser, setError, setUser, updateUser} = useContext(AuthContext);

  const navigate = useNavigate()
  
  const handleRegister = (e) => {
    e.preventDefault()
    const name = e.target.name.value
    const photo_url = e.target.photo_url.value
    const email = e.target.email.value
    const password = e.target.password.value
    const terms = e.target.terms.checked;
   
    
    
    if (!terms) {
      setError("You must accept the terms and conditions.");
      return;
    }


    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser( {displayName: name,photoURL:photo_url})
          .then(() => {
            setUser({ ...user, displayName: name,photoURL:photo_url})
            navigate('/')
          })
          .catch((error) => {
            setError(error);
            setUser(user)
          })

    }).catch((error) => {
    // const errorCode = error.code;
    //   const errorMessage = error.message;
      setError(error)
    // ..
  });

    
    
  };
  return (
    <div className="mt-20 flex items-center justify-center ">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-pink-100">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create an Account ✨
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Full Name
            </label>
            <input
              name="name"
              required
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          {/* Photo URL */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Photo URL
            </label>
            <input
              required
              name="photo_url"
              type="url"
              placeholder="Enter your photo URL"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Email
            </label>
            <input
              required
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 text-sm font-medium mb-1">
              Password
            </label>
            <input
              required
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-center gap-2 text-sm">
            <input
              name="terms"
              required
              type="checkbox"
              id="terms"
              className="accent-pink-500 w-4 h-4"
            />
            <label htmlFor="terms" className="text-gray-600">
              I accept the{" "}
              <Link
                to="/terms"
                className="text-pink-500 hover:text-pink-600 hover:underline"
              >
                terms and conditions
              </Link>
            </label>
          </div>

          {/*ionRegistration Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg shadow-md transition duration-300"
          >
          Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-5">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-pink-500 font-semibold hover:underline hover:text-pink-600"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Registration;
