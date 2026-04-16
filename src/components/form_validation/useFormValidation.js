import React, { useState } from 'react'

const useFormValidation = () => {
    const [formData,setFormData]=useState({name:"",email:"",password:""});
    const [error,setError]=useState();
    const [seePassword,setSeePassword] =useState(false)

    const OnChangeFunc = (e)=>{

        setFormData((prev)=>{

            const {name, value} = e.target;
            
            switch(name){
                case "name":
                    // console.log("hit");
                    setError(prev=>({...prev,[name]:null}))
                    if(value.trim().length < 3 || value.trim().length > 5 ){
                        setError(prev=>({...prev,[name]:"Enter minimum 3 char and maximum 5 char"}))
                    }
                    
                    return {...prev,[e.target.name]:e.target.value}

                case "email":
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    setError(prev=>({...prev,[name]:null}))
                    if (!emailRegex.test(value)) {
                        setError(prev=>({...prev, [name]:"invalid email"}))
                    }

                    return {...prev,[e.target.name]:e.target.value}

                case "password":
                    // console.log("hit");
                    setError(prev=>({...prev,[name]:null}))
                    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
                    if(!passwordRegex.test(value)){
                        setError(prev=>({...prev,[name]:"1 lowercase, 1 uppercase, 1 digit, 1 special char, Minimum 8 chars, "}))
                    }
                    

                    return {...prev,[e.target.name]:e.target.value}
                default:
                    return prev
            }
        })


    }

    const setSeePasswordFunc = ()=>{
        setSeePassword(prev=>!prev);

    }
    const submitForm = (e)=>{
        e.preventDefault();
        
        const{name,email,password}=formData;

        if(name == "" || email=="" || password==""){
            alert("Enter in All Fields")
            return;
        }
        // console.log(error,"error");
        
        (error.name==null && error.email==null && error.password==null) ? alert("name-"+formData.name+"\n"+"Email-"+formData.email+"\n"+"password-"+formData.password) : alert("Enter Data Correctly")
    }
  return {OnChangeFunc, submitForm, formData, error, setSeePasswordFunc, seePassword}
}

export default useFormValidation