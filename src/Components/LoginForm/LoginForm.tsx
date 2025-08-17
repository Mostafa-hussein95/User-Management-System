import axios from "axios";
import { useContext } from "react";
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContext";




export default function LoginForm() {

  interface AuthContextType {
  saveUserData: () => void;
}

  const {saveUserData }=useContext(AuthContext) as AuthContextType
  interface LoginFormInputs {
    username: string;
    password: string;
  }
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>()
  const Navigate = useNavigate()
  const onSubmit = async(data: LoginFormInputs) => {
    try {
      const response=await axios.post( "https://dummyjson.com/auth/login" , data)
      console.log(response?.data?.accessToken)
      localStorage.setItem("userToken",response?.data?.accessToken) 
      saveUserData()
      toast.success("Wow logged in successfully!")
      Navigate ("/dashboard")
    } catch (error) {
      console.log(error)
      toast.error("sorry failed logged in !")
    }
  }



  return (
    <>
      <div className="flex bg-amber-400 min-h-screen flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-lg mx-auto p-6 sm:p-8 md:p-10 bg-white rounded-2xl shadow-md">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
              User Management System
            </h2>
            <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
              Sign In
            </h2>
            <p className="text-center text-gray-500 pt-3">
              Enter your credentials to access your account
            </p>
          </div>

          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-900">
                  UserName
                </label>
                <div className="mt-2">
                  <input
                    placeholder="Enter Your username"
                    id="text"
                    type="text"
                    className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm"
                    {...register("username", { required: "username is req !" })}
                  />
                  {errors.username && <span className="text-red-500">{errors.username.message}</span>}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-900">
                    Password
                  </label>
                  <div className="text-sm">
                    <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                      Forgot password?
                    </a>
                  </div>
                </div>
                <div className="mt-2">
                  <input
                    placeholder="Enter Your Password"
                    id="password"
                    type="password"
                    className="block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400  sm:text-sm"
                    {...register("password", { required: "password is req !" })}
                  />
                  {errors.password && <span className="text-red-500">{errors.password.message}</span>}
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-amber-400 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-500 focus:outline-none focus:ring-2 "
                >
                  Sign in
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
