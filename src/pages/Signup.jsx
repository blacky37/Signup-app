import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../services/auth";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    signup({ email, password });
    navigate("/dashboard"); // redirige vers Bienvenue + email
  };

  return (
    <>
      <div className="bg-[#A7D7C5] h-screen flex items-center justify-center w-full">
        <div className="bg-[#F6FBF9] h-[600px] w-[600px] rounded-3xl py-25 px-25 text-center">
          <h1 className="font-bold text-[2.2em]">Create An Account</h1>
          <p className="my-4">
            Create an account to enjoy all the services without any ads for
            free!
          </p>
          <div className="">
            <form onSubmit={handleSignup}>
              <input
                type="email"
                placeholder="Email Address"
                className="my-4 p-3 w-full bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 mb-4"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="my-4 p-3 w-full bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 mb-4"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button className="bg-[#84C7AE] text-white font-bold mb-4 py-3 px-8 rounded-md">
                Create Account
              </button>
            </form>
            <p>
              Already Have An Account ?{" "}
              <Link to="/login" className="underline">
                {" "}
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
