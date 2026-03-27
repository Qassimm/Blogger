import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import Link from 'next/link'


const BlogItems = ({title,category,image,description,id}) => {

  
  
  return (
    <div className='blog-card-container'>
      <Link href={`/blogs/${id}`}>
      <Image src={image} alt='blog-images'  width={400} height={400} className='border-b border-black '/>
      </Link>
      <p className='blog-card-category'>{category}</p>
      <div className='p-5'>
        <h5 className='blog-card-title'>{title}</h5>
        <p className='blog-card-description' dangerouslySetInnerHTML={{__html:description.slice(0,120)}}></p>
        <Link href={`/blogs/${id}`} className='inline-flex items-center py-2 font-semibold text-center '>
          Read more <Image src={assets.arrow} width={12}  alt='arrow' className='ml-2'/>
        </Link>
      </div>
      
    </div>
  )
}

export default BlogItems
