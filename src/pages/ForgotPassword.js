import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState(null);
  const [step, setStep] = useState(1);

  const sendOtp = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || mobile !== user.mobile) {
      alert("Mobile number not registered!");
      return;
    }

    const randomOtp = Math.floor(1000 + Math.random() * 9000);
    setGeneratedOtp(randomOtp);

    alert("Your OTP is: " + randomOtp); // demo only

    setStep(2);
  };

  const verifyOtp = () => {
    if (parseInt(otp) === generatedOtp) {
      navigate("/reset");
    } else {
      alert("Invalid OTP!");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-3">Forgot Password</h3>

        {step === 1 && (
          <>
            <input
              type="tel"
              className="form-control mb-3"
              placeholder="Registered Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />

            <button className="btn btn-warning w-100" onClick={sendOtp}>
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter 4-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button className="btn btn-success w-100" onClick={verifyOtp}>
              Verify OTP
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
