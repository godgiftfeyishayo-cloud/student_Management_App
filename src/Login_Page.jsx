import { useNavigate } from "react-router";
import { FaEye } from "react-icons/fa6";

export default function Login_Page() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-green-600 flex items-center justify-center p-4">
      <div className="bg-green-700 rounded-lg shadow-lg p-8 w-full max-w-md">
        <button
          // onClick={() => navigate("/")}
          className="text-2xl text-white mb-6 hover:text-gray-200"
        >
          ←
        </button>

        <h1 className="text-center text-2xl font-bold text-white mb-2">
          WSMA
        </h1>
        <h2 className="text-center text-lg font-semibold text-gray-200 mb-6">
          Login to your Account
        </h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-500 transition-colors mt-6"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-gray-200 text-sm my-4">
          Or sign in with
        </p>

        <div className="flex justify-center gap-4">
          <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-lg hover:bg-gray-50">
            G
          </button>
          <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-lg hover:bg-gray-50">
            f
          </button>
          <button className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-lg hover:bg-gray-50">
            X
          </button>
        </div>

        <p className="text-center text-gray-200 text-sm mt-6">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-white font-semibold hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
