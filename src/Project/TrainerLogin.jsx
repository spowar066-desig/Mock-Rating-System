import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TrainerLogin = () => {
  const navigate = useNavigate();
  const [value, setValue] = useState({
    email: "",
    password: ""
  });

  function handle(e) {
    e.preventDefault();

    axios.get("http://localhost:5000/trainer")
      .then((res) => {
        const mydata = res.data;

        const found = mydata.find(
          (v) => v.email === value.email && v.password === value.password
        );

        if (found) {
          alert("Login successful");
          sessionStorage.setItem("isTrainer", "true");
          setValue({ email: "", password: "" }); // <-- Clear inputs
          navigate("/dataHome");
        } else {
          alert("Invalid email or password");
          setValue({ email: "", password: "" }); // <-- Clear inputs
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Something went wrong. Please try again later.");
        setValue({ email: "", password: "" }); // <-- Clear inputs
      });
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <form
        onSubmit={handle}
        className="card p-4 shadow-sm bg-primary-subtle"
        style={{ maxWidth: '400px', width: '100%' }}
      >
        <h2 className="text-center mb-4">Trainer Login</h2>

        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-bold">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter your Email"
            required
            autoComplete="email"
            value={value.email}
            onChange={(e) => setValue({ ...value, email: e.target.value })}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label fw-bold">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Enter your password"
            required
            autoComplete="current-password"
            value={value.password}
            onChange={(e) => setValue({ ...value, password: e.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-success w-100 fw-bold">Login</button>
      </form>
    </div>
  );
};

export default TrainerLogin;
