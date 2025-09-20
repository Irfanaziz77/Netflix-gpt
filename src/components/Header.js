import React, { useState, useEffect } from 'react'
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { signOut , onAuthStateChanged} from "firebase/auth";
import { useDispatch, useSelector } from 'react-redux';
import { current } from '@reduxjs/toolkit';
import { addUser, removeUser } from '../utils/userSlice';
import {LOGO} from "../utils/constant"



const Header = () => {
    const dispatch = useDispatch();

    const Navigate = useNavigate();
    
    const [user, setUser] = useState(null);

  useEffect(()=>{
      const unsubscribe = auth.onAuthStateChanged((currentUser)=>{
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

      useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {
    const {uid, email, displayName,  photoURL} = user;
    dispatch(addUser({uid: uid, email: email, displayName: displayName,  photoURL: photoURL}));

    Navigate("/Browse");
  } else {
    // User is signed out
    // ...
       dispatch(removeUser());
       Navigate("/");
  }
});

  return () => unsubscribe();
    },[])

    return (
        <div className='absolute px-8 py-2 bg-gradient-to-b from-black z-10 w-full flex justify-between' >
            <img
                className='w-40'
                src={LOGO}
                alt='logo' />

            {user && (
                <div className='flex p-2 '>
                    <img className='w-12 h-12'
                        src={user?.photoURL}
                        alt='logo-user' />
                    <button className='font-bold text-white' onClick={handleSignOut}>(Sign Out)</button>
                </div>
            )}
        </div>


    )
};

export default Header;