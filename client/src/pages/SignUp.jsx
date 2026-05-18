import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverURL } from "../App";

const SignUp = () => {
  const primaryColor = "#AA052e";
  const hoverColor = "#b20430ef";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  // const [user, setUser] = useState({
  //   fullName: "",
  //   email: "",
  //   password: "",
  //   mobile: "",
  // });

  // const handleSubmit = (event)=>{
  //   setUser((prev)=>{
  //     return {...prev, [event.target.value]:event.target.name}
  //   })
  // }
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSignUp = async () => {
    try {
      const result = await axios.post(
        `http://localhost:8888/api/auth/signup`,
        {
          fullName,
          email,
          password,
          mobile,
          role,
        },
        { withCredentials: true },
      );
      console.log(result);
    } catch (error) {
      console.log(error.response.data);
      console.log(error.response.status);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 "
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="bg-white  rounded-xl shadow-lg w-full max-w-md p-8 border-1px "
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1
          className=" text-3xl font-bold mb-2 "
          style={{ color: primaryColor }}
        >
          Epicure
        </h1>
        <p className="text-gray-600 mb-8">
          Create your account to get started with delicious food delivery
        </p>

        {/* fullname */}
        <div className="mb-4">
          <label
            htmlFor="fullName"
            className="block text-gray-700 font-medium mb-1 "
          >
            Full Name
          </label>
          <input
            type="text"
            className=" w-full border rounded-lg px-3 py-2  border-gray-300  focus:outline-none focus:border-gray-500 "
            placeholder="Enter your full name"
            style={{ border: `1ps solid ${borderColor}` }}
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
          />
        </div>
        {/* email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-1 "
          >
            Email
          </label>
          <input
            type="text"
            className=" w-full border rounded-lg px-3 py-2  border-gray-300  focus:outline-none focus:border-gray-500 "
            placeholder="Enter your email "
            style={{ border: `1ps solid ${borderColor}` }}
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>
        {/* mobile */}
        <div className="mb-4">
          <label
            htmlFor="mobile"
            className="block text-gray-700 font-medium mb-1 "
          >
            Mobile
          </label>
          <input
            type="text"
            className=" w-full border rounded-lg px-3 py-2  border-gray-300  focus:outline-none focus:border-gray-500 "
            placeholder="Mobile Number "
            style={{ border: `1ps solid ${borderColor}` }}
            onChange={(e) => setMobile(e.target.value)}
            value={mobile}
          />
        </div>
        {/* password */}
        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-1 "
          >
            Password
          </label>
          <div className="relative">
            <input
              type={`${showPassword ? "text" : "password"}`}
              className=" w-full border rounded-lg px-3 py-2 border-gray-300  focus:outline-none focus:border-gray-500 "
              placeholder="Enter your password"
              style={{ border: `1ps solid ${borderColor}` }}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            <button
              className="absolute cursor-pointer right-3 top-3.5 text-gray-600 "
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
            </button>
          </div>
        </div>
        {/* role */}
        <div className="mb-4">
          <label
            htmlFor="role"
            className="block text-gray-700 font-medium mb-1 "
          >
            Role
          </label>
          <div className="flex gap-2">
            {["user", "owner", "deliveryBoy"].map((r) => (
              <button
                type="button"
                key={r}
                className=" flex-1 border cursor-pointer rounded-lg px-3 py-2 text-center font-medium transition-colors "
                onClick={() => setRole(r)}
                style={
                  role === r
                    ? { backgroundColor: primaryColor, color: "white" }
                    : {
                        border: `1px solid ${primaryColor}`,
                        color: primaryColor,
                      }
                }
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <button
          className={` w-full font-semibold  cursor-pointer rounded-lg py-2 transition duration-200  text-white bg-[#AA052e] hover:bg-[#b20430ef] `}
          onClick={handleSignUp}
        >
          SIGN UP
        </button>
        <button
          className="
        w-full mt-4 flex items-center justify-center  cursor-pointer gap-2 border rounded-lg px-4 py-2 transition duration-200 border-gray-400  hover:bg-gray-300
        "
        >
          <FcGoogle size={20} />
          <span>Sign up with Google</span>
        </button>
        <p className="text-center mt-6">
          Already have an account ? &nbsp;
          <span
            onClick={() => navigate("/signin")}
            className=" cursor-pointer text-[#AA052e]"
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
