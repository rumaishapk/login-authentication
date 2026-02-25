import { useState } from "react";

const App = () => {
  const [Username, setUsername] = useState("");
  const [password, setPassword] = useState();
  const [email, setEmail] = useState("");

  async function handleClick() {
    try{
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
  }catch(error){
     console.log("can not login");
     
  }
  
}


  return (
    <div className="container">
      <div className="login-card">
        <form>
          <h2 className="heading">Login</h2>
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
            {/* <input
              className="input-group"
              type="email"
              placeholder="Enter your email"
              onChange={(event) => {
                setEmail(event.target.value);
              }}
              value={email}
            /> */}
          </div>

          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot-pw">
              Forget Password?
            </a>
          </div>

          <button type="submit" className="login-btn" onClick={handleClick}>
            LOG IN
          </button>
          <p className="signup">
            Not a member? <a href="#">Sign up now</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default App;
