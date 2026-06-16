import React from 'react'

function Header({username, email}) {
  return (
    <div>
        <header className='flex h-[80px] justify-between items-center bg-gray-200 px-15 '>
        <div className='text-2xl font-bold'>logo</div>

        <nav className='flex gap-10 list-none'>
          <li>Home</li>
          <li>Serve</li>
          <li>Shop</li>
          <li>Pricing</li>
          <li>About</li>
        </nav>

        <div className='flex items-center gap-5'>
          {/* <div className='bg-amber-300 px-5 py-1 rounded-lg'>Login</div>
          <div className='px-5 py-1 bg-green-300 rounded-lg'>Register</div> */}

          <div>
            <h2 className='text-sm'>{username}</h2>
            <p className='text-xs text-gray-500'>{email}</p>
          </div>
          <div className='w-[50px] h-[50px] rounded-full overflow-hidden'>
            <img src="https://i.pinimg.com/1200x/bb/18/04/bb180483c9f3711c387e20aac0258d13.jpg" alt="" />
          </div>
        </div>
      </header>
    </div>
  )
}

export default Header