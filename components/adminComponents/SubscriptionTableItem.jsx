import React from 'react'

const SubscriptionTbleItem = ({email , mongoId, date,deleteEmail}) => {

  const emailDate = new Date(date)

  return (
    <tr className='bg-white border-b text-left '>
        <th scope='row' className='px-6 py-4 font-medium text-gray-900 whitespace-nowrap'>
            {email?email:"no email"}
        </th>
        <td className='px-6 py-4 hidden sm:block'>
            {emailDate.toDateString()}
        </td>
        <td onClick={()=> deleteEmail(mongoId)} className='px-6 py-4 cursor-pointer text-red-600'>
          Delete
        </td>
    </tr>
  )
}

export default SubscriptionTbleItem
