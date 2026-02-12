import { useNavigate } from "react-router";

export default function Landing_Page() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-center justify-center">
      <div className="text-center flex flex-col items-center justify-center gap-2">
        <svg
          width="400"
          height="200"
          viewBox="0 0 400 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="200" cy="100" r="70" fill="#22C55E" />

          <path
            d="M160 75 L200 60 L240 75 L240 125 L200 110 L160 125 Z"
            fill="white"
          />
          <line
            x1="200"
            y1="60"
            x2="200"
            y2="110"
            stroke="#22C55E"
            stroke-width="3"
          />
        </svg>
        <h1 className="text-4xl font-bold text-white">GSMA</h1>
        <p className="text-sm text-gray-200">
          Learn • Track • {" "}
          <button
            onClick={() => navigate("login")}
            className="text-sm text-gray-200 mb-6 hover:text-gray-200"
          >
        Achieve
          </button>
        </p>
        {/* <div className="flex gap-4 mt-8">
          <button
            // onClick={() => navigate("/login")}
            className="px-6 py-2 bg-white font-bold rounded"
          >
            Login
          </button>
          <button
            // onClick={() => navigate("/sign up")}
            className="px-6 py-2 bg-white font-bold rounded"
          >
            Sign Up
          </button>
        </div> */}
      </div>
    </div>
  );
}
