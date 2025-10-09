import React, { useState, useEffect } from 'react'
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useDispatch, useSelector } from 'react-redux';
import { current } from '@reduxjs/toolkit';
import { addUser, removeUser } from '../utils/userSlice';
import { LOGO, SUPPORTED_LANGUAGE } from "../utils/constant"
import { toggleGptSearchView } from '../utils/gptSlice';
import { changeLnaguage } from '../utils/configSlice';



const Header = () => {
  const dispatch = useDispatch();
  const Navigate = useNavigate();
const showGptSearch = useSelector((store)=>store.gpt.showGptSearch);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    })
  })

  const handleSignOut = () => {
    signOut(auth).then(() => {
      Navigate("/")
    }).catch((error) => {
      Navigate("/error")
    });
  }

  const handleGptSearch = () => {
    //Toggle GPT  search
    dispatch(toggleGptSearchView());
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(addUser({ uid: uid, email: email, displayName: displayName, photoURL: photoURL }));

        Navigate("/Browse");
      } else {
        // User is signed out
        // ...
        dispatch(removeUser());
        Navigate("/");
      }
    });

    return () => unsubscribe();
  }, [])

const handleLangChange = (e)=>{
     dispatch(changeLnaguage(e.target.value));
}

  return (
    <div className='absolute px-8 py-2 bg-gradient-to-b from-black z-10 w-full  justify-between flex flex-col md:flex-row' >
      <img
        className='w-40 mx-auto md:mx-0'
        src={LOGO}
        alt='logo' />

      {user && (
        <div className='flex p-2 justify-between'>
     {showGptSearch &&(
          <select onChange={handleLangChange} className='p-2 bg-gray-900 text-white'>
            {SUPPORTED_LANGUAGE.map((lang) => (
              <option key={lang.identifire} value={lang.identifire}>
                {lang.name}</option>
            ))}

          </select>
)}
          <button className='py-2 px-4 m-2 bg-purple-800 text-white rounded-lg mx-4 my-2' onClick={handleGptSearch}>
            {showGptSearch ? "Homepage" : "GPT Search"}
            </button>
          <img className='w-12 h-12 hidden md:block'
            src={user?.photoURL}
            alt='logo-user' />
          <button className='font-bold text-white' onClick={handleSignOut}>(Sign Out)</button>
        </div>
      )}
    </div>


  )
};

export default Header;