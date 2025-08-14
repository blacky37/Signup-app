import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const res = login({ email, password });
    if (res.ok) {
      navigate("/dashboard");
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="min-h-screen bg-[#A7D7C5] h-screen flex items-center justify-center w-full">
      <form
        onSubmit={handleLogin}
        className="bg-[#F6FBF9] h-[600px] w-[600px] rounded-3xl py-25 px-25 text-center"
      >
        <h2 className="font-bold text-[2.2em]">Connexion</h2>

        {error && <div className="mb-3 text-sm text-red-600">{error}</div>}

        <input
          type="email"
          placeholder="Email"
          className="my-4 p-3 w-full bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="my-4 p-3 w-full bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="bg-[#0026ff] text-white font-bold mb-4 py-3 px-8 rounded-md">
          Se connecter
        </button>

        <p className="text-sm text-center mt-4">
          Pas encore inscrit ?{" "}
          <Link to="/" className="text-green-600 underline">
            Créer un compte
          </Link>
        </p>
      </form>
    </div>
  );
}
