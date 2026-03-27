import React, { useState } from 'react'
import Navbar from './Navbar'
import axios from 'axios';
import { toast } from 'react-toastify';

const Header = () => {

  const [email, setEmail] = useState("");

  const onSubmitHandle = async (event) =>{
    event.preventDefault();
    const formData = new FormData();
    formData.append("email",email);
    const res = await axios.post("/api/email",formData);
    if(res.data.success){
      toast.success(res.data.msg);
      setEmail("");
    }else{
      toast.error("Email required")
    }
  }

  return (

    <>
    <div className='header-section'>
        <Navbar/>
        <div className='hero-text-container'>
            <h1 className='hero-heading'>Latest Blogs</h1>
            <p className='hero-slogan-text'>Dive into the latest blogs and stay updated with ideas that inspire, inform, and spark curiosity.</p>
            <form onSubmit={onSubmitHandle} className='hero-form' action="">
                <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" name='email' placeholder='Enter your email' className='hero-input-of-email'/>
                <button  className='hero-subscribe-btn'>Subscribe</button>
            </form>
        </div>
    </div>
    </>
  )
}

export default Header
