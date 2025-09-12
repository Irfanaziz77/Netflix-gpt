import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState();

  const toggleSignInForm = ()=>{
        setIsSignInForm(!isSignInForm);
  }


  return  <div className="">
    <Header/>
    <div>
    <img className="absolute" src="https://assets.nflxext.com/ffe/siteui/vlv3/0b0dad79-ad4d-42b7-b779-8518da389976/web/IN-en-20250908-TRIFECTA-perspective_0647b106-80e1-4d25-9649-63099752b49a_large.jpg" alt="BG-LOGO"/>
  </div>

       <form className="w-3/12 p-12 absolute bg-black my-36 mx-auto right-0 left-0 text-white bg-opacity-70">

            <h1 className="font-bold text-3xl py-4">{isSignInForm ?"Sign In" : "Sign Up"}</h1>

           {!isSignInForm && <input type="text" placeholder="Full Name" className="p-2 my-4 w-full bg-gray-700 bg-opacity-80 border border-white rounded-lg" />
           }

            <input type="email" placeholder="Email Address" className="p-2 my-4 w-full bg-gray-700 bg-opacity-80 border border-white rounded-lg" />

            <input type="password" placeholder="Password" className="p-2 my-4 w-full bg-gray-700 bg-opacity-80 border border-white rounded-lg"/>

            <button className="p-4 my-6 bg-red-700 w-full text-2xl rounded-lg">Sign In</button>

            <p className="py-4 text-white cursor-pointer" onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign Up Now": "Already registered? Sign In Now."}</p>
       </form>
  </div>

}

export default Login;