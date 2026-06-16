import React, { useState } from 'react'

function State() {
    const [count, setCount] = useState(0);

    const Decrement = () => {
        setCount(count - 1);
    }

    const Increment = () => {
        setCount(count + 1);
    }

    return (
        <div className='h-screen w-screen flex justify-center items-center'>
            <div className='flex gap-10 items-center'>
                <button onClick={Decrement} className='py-1 px-5 bg-amber-300 rounded-md'> - </button>
                <p>{count}</p>
                <button onClick={Increment} className='py-1 px-5 bg-green-300 rounded-md'> + </button>
            </div>
        </div>
    )
}

export default State