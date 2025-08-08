import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"
const Login = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const onSubmit = (data) => console.log(data)
    return (
        <>
            <dialog id="my_modal_3" className="modal">
                <div className="modal-box dark:bg-slate-800 dark:text-white">
                    <form
                    onSubmit={handleSubmit(onSubmit)}
                    method="dialog" className='flex flex-col items-center'>
                        {/* if there is a button in form, it will close the modal */}
                        <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        onClick={()=>document.getElementById("my_modal_3").close()}
                        >✕</Link>
                    
                    <h3 className="font-bold text-[30px] text-pink-500">Login</h3>
                    <div className='mt-4'>
                        <span>Email</span>
                        <br />
                        <input
                       
                        type="email" placeholder='Enter your email' className='w-80 px-2 border rounded-md outline-none mt-1' 
                         {...register("email", { required: true })}
                        />
                        
                    </div>
                    <div className='-ml-40 text-red-400 mt-1'>{errors.email && <span>This field is required</span>}</div>
                    <div className='mt-4'>
                        <span>Password</span>
                        <br />
                        <input type="text" placeholder='Enter your password' className='w-80 px-2 border rounded-md outline-none mt-1'
                        {...register("password", { required: true })}
                       

                        />
                         
                    </div>
                    <div className='-ml-40 text-red-400 mt-1'>{errors.password && <span>This field is required</span>}</div>
                    <div className='w-80 flex items-center justify-between'>
                        <button className='btn mt-6 btn-secondary'>Login</button>
                        <div className='mt-5'><span className='text-sm'>Not registered?</span> <Link to="/signup" className='text-sm text-blue-400 underline'>Signup</Link></div>
                    </div>
                    </form>
                </div>
            </dialog>
        </>
    )
}

export default Login