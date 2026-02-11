import React, { useState } from "react";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { app } from "../firebase";

function MobileOTP() {
  const auth = getAuth(app);

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  // Send OTP
  const sendOtp = () => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      "recaptcha-container",
      {},
      auth
    );

    const appVerifier = window.recaptchaVerifier;

    signInWithPhoneNumber(auth, "+91" + phone, appVerifier)
      .then((confirmationResult) => {
        setConfirmation(confirmationResult);
        alert("OTP sent!");
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  // Verify OTP
  const verifyOtp = () => {
    confirmation
      .confirm(otp)
      .then(() => {
        alert("Phone verified successfully!");
      })
      .catch(() => {
        alert("Invalid OTP!");
      });
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-3">Mobile OTP Login</h3>

        <input
          type="tel"
          className="form-control mb-3"
          placeholder="Enter mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button className="btn btn-warning w-100 mb-3" onClick={sendOtp}>
          Send OTP
        </button>

        <input
          type="number"
          className="form-control mb-3"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button className="btn btn-success w-100" onClick={verifyOtp}>
          Verify OTP
        </button>

        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}

export default MobileOTP;
