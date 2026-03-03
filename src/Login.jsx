import { useState ,useEffect} from "react";
import { supabase } from "./createclient";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
  setEmail("");
  setPassword("");
}, []);

  const handleLogin = async (e) => {
  e.preventDefault()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  })

  if (error) {
    alert(error.message)
  } else {
    alert("Login successful")

    // ✅ CLEAR FORM HERE
    setEmail("")
    setPassword("")
  }
}

  async function handleSignup(e) {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Check your email to confirm signup");
    }
  }

  async function handleForgotPassword(e) {
  e.preventDefault();

  if (!resetEmail) {
    alert("Please enter your email");
    return;
  }

  const { error } = await supabase.auth.resetPasswordForEmail(
    resetEmail,
    {
      redirectTo: "http://localhost:5173/reset-password",
    }
  );

  if (error) {
    alert(error.message);
  } else {
    alert("Password reset email sent! Check your inbox.");
  }
}

  return (
    <div className="container">
      <form className="login-form" autoComplete="off">
        <h1>  WELCOME  </h1>
        <h2>  User Login </h2>

        <input
  type="email"
  placeholder="Email"
  value={email}
  autoComplete="new-email"
  onChange={(e) => setEmail(e.target.value)}
/>

<input
  type="password"
  placeholder="Password"
  value={password}
  autoComplete="new-password"
  onChange={(e) => setPassword(e.target.value)}
/>

        <button 
  className="login-btn"
  onClick={handleLogin}
>
  Login
</button>

<button 
  className="signup-btn"
  onClick={handleSignup}
>
  Sign Up
</button>



<button
  className="forgot-btn"
  onClick={(e) => {
    e.preventDefault();
    setShowReset(true);
  }}
>
  Forgot Password
</button>

{showReset && (
  <>
    <input
      type="email"
      placeholder="Enter email for password reset"
      value={resetEmail}
      onChange={(e) => setResetEmail(e.target.value)}
    />

    <button
      className="forgot-btn"
      onClick={handleForgotPassword}
    >
      Send Reset Link
    </button>
  </>
)}
      </form>
    </div>
  );
};

export default Login;