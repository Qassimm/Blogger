"use client"


import SubscriptionTableItem from '@/components/adminComponents/SubscriptionTableItem'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const page = () => {

  const [email, setEmail] = useState([])

  const deleteEmail = async (mongoId) => {
    const res =await axios.delete("/api/email", {
      params:{
        id:mongoId
      }
    });
    if(res.data.success){
      toast.success(res.data.msg);
      fetchEmail();
    }else{
      toast.error("Error");
    }
  }

    const fetchEmail = async () => {
      const res = await axios.get("/api/email")
      setEmail(res.data.email);
    }

    useEffect(() => {
      fetchEmail();
    }, [])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 '>
      <h1>All Sucscription</h1>
      <div className='relative max-w-[600px] h-[80vh] overflow-x-auto mt-4 border border-gray-400 scrollbar-hide'>
        <table className='w-full text-sm text-gray-500 '>
          <thead className=' text-xs text-left text-gray-700 uppercase bg-gray-50 '>
            <tr>
              <th scope='col' className='px-6 py-3 '>Email Subscription</th>
              <th scope='col' className='px-6 py-3 hidden sm:block'>Date</th>        
              <th scope='col' className='px-6 py-3 '>Action</th>
            </tr>
          </thead>
          <tbody>
          {email.map((mail, index) => (<SubscriptionTableItem key={index} mongoId={mail._id} email={mail.email} date={mail.date} deleteEmail={deleteEmail}/>))}
          </tbody>
        </table>
      </div>
    </div>
  )


}

export default page
