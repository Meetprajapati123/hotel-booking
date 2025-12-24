import './register.css';

function Register() {
  return (
    <div className="main-container-1">

      {/* FORM */}
      <div className="this-container-3">
        <h1>Create your account</h1>

        <label>Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <label>Phone number</label>
        <input type="text" placeholder="Enter your number" />

        <div className="terms">
          <input type="checkbox" />
          <span>I agree to the Terms of Service and Privacy Policy</span>
        </div>

        <button>Sign Up</button>

        <span className="login-link">
          Already have account? <b>Login</b>
        </span>
      </div>

      {/* IMAGE */}
      <div className="this-container-4"></div>

    </div>
  );
}

export default Register;
