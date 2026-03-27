"use client"

import { assets } from '@/assets/assets'
import axios from 'axios'
import Image from 'next/image'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

const page = () => {

  const [image , setImage] = useState(false);
  const [data, setData] = useState({title:"", description:"", category:"Startup",author:"Alex", authorImage:"/authorImg.png" });

 const onChangeHandler = (event) => {
  const name = event.target.name;
  const value = event.target.value;
  setData(data=>({...data,[name]:value}));
 }

 const onSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("author", data.author);
    formData.append("authorImage", data.authorImage);
    formData.append("image",image);
    const response = await axios.post('/api/blog', formData);
    if(response.data.success){
      toast.success(response.data.msg)
       setData({
        title: "",
        description: "",
        category: "",
        author: "Alex",
        authorImage: "/authorImg.png"
      });
      setImage(null);
    }else{
      toast.error("Oops! Error has been occurred");
    }
  }

  return (
    <>
    <form onSubmit={onSubmitHandler} action="" className='pt-5 px-5 sm:pt-12 sm:pl-16'>
      <p className='text-xl'>Upload Thumbnail</p>
      <label htmlFor="image">
        <Image className='mt-4' src={!image?assets.upload_area : URL.createObjectURL(image)} width={140} height={70} alt='dummy-image'/>
      </label>
      <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required/>
      <p className='text-xl mt-4 '>Blog title</p>
      <input name='title' onChange={onChangeHandler} value={data.title} type="text" placeholder='type here' required  className='w-full sm:w-[500px] mt-4 px-4 py-3 border '/>
      <p className='text-xl mt-4 '>Blog description</p>
      <textarea name='description' onChange={onChangeHandler} value={data.description} type="text" placeholder='Write content here' rows={6} required  className='w-full sm:w-[500px] mt-4 px-4 py-3 border ' />
      <p className="text-xl  mt-4">Blog category</p>
      <select name="category" onChange={onChangeHandler} value={data.category} className='w-40 px-4 py-3 mt-4 border text-gray-500'>
        <option value="Startup">Startup</option>
        <option value="Technology">Technology</option>
        <option value="LifeStyle">LifeStyle</option>
      </select>
      <br></br>
      <button className='mt-8 w-40 h-12 border-2 bg-black text-white hover:bg-white hover:text-black hover:font-bold  ' type='submit' >
        ADD
      </button>
    </form>
    </>


)
}

export default page
