import React from 'react';
import useFormValidation from "./useFormValidation.js";
import eyeOpen from "../../assets/el--eye-open.svg";
import eyeClose from "../../assets/el--eye-close.svg";

const FormValidation = () => {
    const {OnChangeFunc, submitForm,formData, error, setSeePasswordFunc, seePassword} = useFormValidation();
  return (
    <>
    <div className='flex w-screen h-screen items-center justify-center bg-gray-300'>
    <div className='w-[90%] md:w-[40%] border-2 border-gray-400 border-dashed flex flex-col gap-3 p-3'>
    <div>
        <p className='text-xl text-gray-600 text-shadow-2xs font-bold text-center '>Form Validation Demo</p>
    </div>
    <form onSubmit={submitForm} className='border-2 border-gray-400 border-dotted rounded m-3  p-3 flex flex-col gap-3'>
        <div className='flex flex-col'>
        <input type='text' name='name' onChange={OnChangeFunc} placeholder='Name' className='border-1 border-gray-400 rounded h-9 p-2 outline-0 bg-gray-100 text-gray-500'/>
            {error?.name && <span className='text-red-600  text-sm tracking-wide'>{error?.name}</span>}
        </div>
        <div className='flex flex-col'>
        <input type='text' name='email' onChange={OnChangeFunc} placeholder='Email' className='border-1 border-gray-400 rounded h-9 p-2 outline-0 bg-gray-100 text-gray-500'/>
            {error?.email && <p  className='text-red-600  text-sm tracking-wide'>{error?.email}</p>}
        </div>
        <div className='flex flex-col relative'>
        <input type={`${seePassword ? "text" : "password"}`} name='password' onChange={OnChangeFunc} placeholder='Password' className='border-1 border-gray-400 rounded h-9 p-2 outline-0 bg-gray-100 text-gray-500'/>
            {error?.password && <p  className='text-red-600  text-sm tracking-wide'>{error?.password}</p>}
            <div className='absolute top-1.5 right-2'>
                <p onClick={setSeePasswordFunc}>{seePassword ? <img src={eyeClose} className='w-6'/> : <img src={eyeOpen} className='w-6'/> }</p>
            </div>
        </div>
        <button type='submit' className='py-3 px-7 text-white bg-gray-500 rounded self-center'>Submit</button>
    </form>
    </div>
    </div>
    </>
  )
}

export default FormValidation