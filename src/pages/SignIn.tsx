import React from "react";
import { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
import api from "../axios/instance";
export default function Signin() {
  const [Email, setEmail] = useState("")
  const [Password, setPassword] = useState("")
  const navigate=useNavigate()
  const login=async ()=>{
   
    try{
      const response=await api.post("/api/v1/signin",{
          username: Email,
          password: Password,
      });
      
      localStorage.setItem("token" , response.data.token.toString())
      console.log( response.data.token.toString())
      
    }catch(err:any){
        if(err){
          console.log(err.response.data.error) // error that you mentioned in backend 
        }
        else{
          console.log(console.error("Unexpected error", err));
          
        }

    }

}
  const submitHandler=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    login()
    navigate('/Home')
  
  }
  return (
    <div className="flex h-screen">
      {/* Left Side with Background Image and Branding */}
      <div
        className="w-1/2 bg-cover bg-center flex flex-col justify-center items-center text-white px-12"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1581091012184-5c8ef78d3a3e?auto=format&fit=crop&w=800&q=80')",
        }}
      >
        <h1 className="text-6xl font-extrabold mb-4 tracking-wide text-indigo-500 drop-shadow-lg">
          Share Brain
        </h1>
        <p className="text-lg max-w-md text-indigo-500 leading-relaxed font-medium drop-shadow-md">
          Store and organize all your important links, notes, and documents
          from across the web — all in one secure, accessible place.
        </p>
      </div>

      {/* Right Side with Sign-up Form */}
      <div className="w-1/2 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-300">
        <div className="bg-white p-10 rounded-xl shadow-xl w-96 items-center">
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">
            Welcome Back
          </h2>
          <form onSubmit={submitHandler} className="space-y-5">
            
            <input
              type="email"
              value={Email}
               onChange={(e)=>{setEmail(e.target.value)}}
              placeholder="Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
            <input
              type="password"
              placeholder="Password"
              value={Password}
              onChange={(e)=>{setPassword(e.target.value)}}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all"
            >
              Sign Up
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Don't have an account?{" "}
            <Link to="/Signup" className="text-indigo-600 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
