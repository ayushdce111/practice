import React from 'react'
import { Link } from 'react-router'

const Index = () => {
  return (
    <>
        <ol className='m-5 list-decimal'>
            <li className='text-gray-500 font-bold'>
                <Link to={"/form_validation"}>form Validation</Link>
            </li>
        </ol>
    </>
  )
}

export default Index