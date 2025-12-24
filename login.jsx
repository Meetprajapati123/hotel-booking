import "./login.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">


        {/* FORM SIDE */}
        <div className="login-form">
          <h1>hello,</h1>
          <h2>welcome back</h2>
          <p>Ready to manage billing, stock and sales with ease?</p>

          <input type="email" placeholder="Enter Your Email" />
          <input type="password" placeholder="Password" />

          <div className="login-options">
            <label>

              <input type="checkbox" />  <span className="t1-span">Remember me</span>

            </label>
            <span>Forgot password</span>
          </div>

          <button>Login</button>

          <div className="signup">
            Don’t have an account? <b>Sign up</b>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <div className="login-image"></div>
      </div>
    </div>
  );
}

export default Login;
