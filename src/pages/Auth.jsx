import React from "react";
import { Github } from "lucide-react";
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Auth() {

     const navigate = useNavigate();
    const location = useLocation();
    
  const handleGitHubLogin = () => {
    window.location.href = `http://localhost:4000/api/auth/github/`; // must be set in .env
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");
    const name = params.get("name")

    if (token ) {
      localStorage.setItem("spectra_token", token);

      if (name) {
            localStorage.setItem("spectra_name", decodeURIComponent(name));
        }
      navigate("/dashboard"); // or wherever the app should land
    }
  }, [location, navigate]);



  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f9fd] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-[#00477B] text-center mb-6">
          Login to Spectra
        </h2>

        {/* GitHub Login Button */}
        <button
          onClick={handleGitHubLogin}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#00477B] text-white font-medium hover:bg-[#00345a] transition"
        >
          <Github className="w-5 h-5" />
          Sign in with GitHub
        </button>

        {/* Coming Soon: email login */}
        <p className="text-center text-sm text-gray-400 mt-4">
          More login options coming soon.
        </p>
      </div>
    </div>
  );
}
