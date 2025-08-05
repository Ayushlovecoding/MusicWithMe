import React, { useEffect, useState } from 'react';
import { assets } from '../assets/frontend-assets/assets';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase';

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Google Login Function
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error.message);
    }
  };

  return (
    <>
      <div className='w-full flex justify-between items-center font-semibold'>
        <div className='flex items-center gap-2'>
          <img
            onClick={() => navigate(-1)}
            className='w-8 bg-black p-2 rounded-2xl cursor-pointer'
            src={assets.arrow_left}
            alt=''
          />
          <img
            onClick={() => navigate(1)}
            className='w-8 bg-black p-2 rounded-2xl cursor-pointer'
            src={assets.arrow_right}
            alt=''
          />
        </div>

        <div className='flex items-center gap-4'>
          <p className='bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block cursor-pointer'>
            Explore Premium
          </p>
          <p
  onClick={() => navigate('/upload')}
  className='bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer hover:bg-purple-600 transition-colors'
>
  ⬆️ Upload
</p>

          {/* 👇 USER INFO */}
          {user ? (
            <img
              src={user.photoURL}
              alt='Profile'
              className='w-7 h-7 rounded-full object-cover'
              title={user.displayName || user.email}
            />
          ) : (
            <p
              onClick={handleLogin}
              className='bg-purple-500 text-black w-16 h-7 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-600 transition'
            >
              Login
            </p>
          )}
        </div>
      </div>

      <div className='flex items-center gap-2 mt-4'>
        <p className='bg-white text-black px-4 py-1 rounded-2xl cursor-pointer'>
          All
        </p>
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Music</p>
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Podcasts</p>
      </div>
    </>
  );
};

export default Navbar;
