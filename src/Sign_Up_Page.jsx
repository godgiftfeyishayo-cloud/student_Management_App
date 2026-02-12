import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router";

// const Sign_Up_Page = () => {};
// [
//   {type:"email",Label:"Email"},
//   {type:"password",Label:"Password"},
//   {type:"password",Label:"Confirm Password"},
// ]
// {Sign_Up_Page((x) => (<input type={x.type} placeholder={x.Label} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"/>) )}

// const togglePasswordVisibility = () => {
//   setShowPassword((prev) => !prev);
// };

export default function Sign_Up_Page() {
  const navigate = useNavigate();
  const [email] = useState("E");
  const [password] = useState("P");
  const [confirmPassword] = useState("CP");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, showSetPassword] = useState(false);
  return (
    <div className="min-h-screen bg-green-600 flex items-center justify-center p-4">
      <div className="bg-green-700 rounded-lg shadow-lg p-8 w-full max-w-md">
        <button
          onClick={() => navigate("/")}
          className="text-2xl text-white mb-6 hover:text-gray-200"
        >
          ←
        </button>
        <h1 className="text-center text-2xl font-bold text-white mb-2">GSMA</h1>
        <h2 className="text-center text-lg font-semibold text-gray-200 mb-6">
          Create your Account
        </h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Email
            </label>
            <div>
              <input
                // onChange={(e) => setEmail(e.target)}
                value={email}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                value={password}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
              />
              <div onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <FaEye className=" absolute top-4 right-2 text-green-800" />
                ) : (
                  <FaEyeSlash className="absolute top-4 right-2 text-green-800" />
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Confirm Password
            </label>
            <div className="relative">
              <input
                value={confirmPassword}
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
              />
              <div onClick={() => showSetPassword(!showConfirmPassword)}>
                {showConfirmPassword ? (
                  <FaEye className=" absolute top-4 right-2 text-green-800" />
                ) : (
                  <FaEyeSlash className="absolute top-4 right-2 text-green-800" />
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-500 transition-colors mt-6"
          >
            Sign up
          </button>
        </form>
        <p className="text-center text-gray-200 text-sm my-4">
          Or sign up with
        </p>
        <div className="flex justify-center gap-4">
          <button className="w-10 h-10 border border-gray-300 rounded-full text-white flex items-center justify-center text-lg hover:bg-gray-900">
            G
          </button>
          <button className="w-10 h-10 border border-gray-300 rounded-full flex text-white items-center justify-center text-lg hover:bg-gray-900">
            f
          </button>
          <button className="w-10 h-10 border border-gray-300 rounded-full flex text-white items-center justify-center text-lg hover:bg-gray-900">
            X
          </button>
        </div>
      </div>
    </div>
  );
}
