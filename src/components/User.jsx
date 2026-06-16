import React from 'react'

function User({users}) {
  return (
    <div className='grid grid-cols-3 gap-5 p-10'>
        { users.map((user) => (
            <div key={user.id} className='bg-gray-200 h-[400px] p-5 rounded-md'>
                <div className='w-[170px] h-[170px] mx-auto rounded-full overflow-hidden'>
                    <img src={user.image} alt="" />
                </div>
                <div className='p-5'>
                    <p className='text-center'>{user.name}</p>

                </div>
            </div>
        )) }

    </div>
  )
}

export default User