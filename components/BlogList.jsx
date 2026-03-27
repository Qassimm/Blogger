

import React, { useEffect, useState } from 'react'
import BlogItems from './BlogItems'
import axios from 'axios';

const BlogList = () => {

    const [menu, setMenu] = useState("All");
  const [blogs, setBlogs] = useState([]);

  const fetBlogData = async () => {
    const res = await axios.get('/api/blog');
    setBlogs(res.data.blogss);
    console.log(res.data.blogss);
  }

  useEffect(()=> {
    fetBlogData();
  }, [])

  return (
    <div>
      <div className='flex justify-center gap-6 my-10 '>
        <button onClick={() => setMenu("All")} className= {menu === "All"?'bg-black text-white py-1 px-4 rounded-sm':""}>All</button>
        <button onClick={() => setMenu("Technology")} className= {menu === "Technology"?'bg-black text-white py-1 px-4 rounded-sm':""} >Technology</button>
        <button onClick={() => setMenu("Startup")} className= {menu === "Startup"?'bg-black text-white py-1 px-4 rounded-sm':""}>Startup</button>
        <button onClick={() => setMenu("LifeStyle")} className= {menu === "LifeStyle"?'bg-black text-white py-1 px-4 rounded-sm ':""}>LifeStyle</button>
      </div>
      <div className='blog-list-container'>
        {blogs.filter((item) => menu==="All"?true: item.category === menu).map((item, index)=> (
            <BlogItems key={index} id={item._id} image={item.image} title={item.title} category={item.category} description={item.description}/>
        ))}
      </div>
    </div>
  )
}

export default BlogList
