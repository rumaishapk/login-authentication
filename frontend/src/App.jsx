import { useState } from "react";

const App = () => {
  const [Username, setUsername] = useState("");
  const [password, setPassword] = useState();
  const [email, setEmail] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  async function handleLogin() {
    try {
      await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: Username,
          password,
        }),
      });
    } catch (error) {
      console.log("can not login");
    }
  }
  async function handleSignUp() {
    try {
      await fetch("http://localhost:3000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: Username,
          email,
          password,
        }),
      });
    } catch (error) {
      console.log("can not login");
    }
  }

  return (
    <div className="container">
      <div className="login-card">
        <form>
          <h2 className="heading">{isSignup ? "Sign Up" : "Login"}</h2>
          <div>
            <input
              type="text"
              className="input-group"
              placeholder="Enter the username"
              onChange={(event) => {
                setUsername(event.target.value);
              }}
              value={Username}
            />
          </div>
          <div>
            <input
              className="input-group"
              type="password"
              placeholder="Enter the Password"
              onChange={(event) => {
                setPassword(event.target.value);
              }}
              value={password}
            />
          </div>
          <div>
            {isSignup && (
              <input
                className="input-group"
                type="email"
                placeholder="Enter your email"
                onChange={(event) => {
                  setEmail(event.target.value);
                }}
                value={email}
              />
            )}
          </div>

          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot-pw">
              Forget Password?
            </a>
          </div>

          <button
            type="submit"
            className="login-btn"
            onClick={isSignup ? handleSignUp : handleLogin}
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
          <p className="signup">
            {isSignup ? " Already have an account ? " : "Not a member?"}{" "}
            <a href="#" onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? "Login Now" : "Sign up now"}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default App;
