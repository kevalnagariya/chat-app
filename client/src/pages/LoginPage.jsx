import React, { useEffect, useState } from 'react'
import assets from '../assets/assets'

const LoginPage = () => {
  // State to track whether we are in Sign Up or Login mode
  const [currState, setCurrState] = useState("Sign up")

  // State to check if the first step of Sign Up is completed
  const [isDataSubmitted, setIsDataSubmitted] = useState(false)

  // Input fields state
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [bio, setBio] = useState("")

  // Handle form submission
  const onSubmitHandler = (e) => {
    e.preventDefault()

    // If in Sign Up mode and first step is not done yet, move to bio step
    if (currState === "Sign up" && !isDataSubmitted) {
      setIsDataSubmitted(true)
      return
    }

    // TODO: Add backend API call for Login or Signup
    console.log("Form submitted:", { fullName, email, password, bio })
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center
    justify-center gap-8 sm:jsutify evenly max-sm:flex-col
    backdrop-blur-2xl"
    >
      {/* ------- Left Section: Logo ------- */}
      <img
        src={assets.logo_big}
        alt=""
        className="w-[min(30vw,250px)]"
      />

      {/* ------- Right Section: Form ------- */}
      <form
        onSubmit={onSubmitHandler}
        className="border-2 bg-white/8 text-white border-gray-500
      p-6 rounded-lg shadow-lg grid gap-5"
      >
        {/* Form title and back button if user is on step 2 of Sign Up */}
        <h2 className="font-medium text-2xl flex justify-between items-center">
          {currState}
          {isDataSubmitted && (
            <img
              onClick={() => setIsDataSubmitted(false)} // Go back to step 1
              src={assets.arrow_icon}
              alt=""
              className="w-5 cursor-pointer"
            />
          )}
        </h2>

        {/* Full Name input: Only show in Sign Up step 1 */}
        {currState === "Sign up" && !isDataSubmitted && (
          <input
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            type="text"
            className="p-2 border border-gray-500 rounded-md focus:outline-none"
            placeholder="Full Name"
            required
          />
        )}

        {/* Email & Password: Show in Login and Sign Up step 1 */}
        {!isDataSubmitted && (
          <>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email Address"
              required
              className="p-2 border border-gray-500 rounded-md 
          focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="Password"
              required
              className="p-2 border border-gray-500 rounded-md 
          focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </>
        )}

        {/* Bio: Only show in Sign Up step 2 */}
        {currState === "Sign up" && isDataSubmitted && (
          <textarea
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            rows={4}
            className="p-2 border border-gray-500 rounded-md 
          focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="provide a short bio..."
            required
          ></textarea>
        )}

        {/* Submit Button */}
        <button
          className="py-3 bg-gradient-to-r from-purple-400
        to-violet-600 text-white rounded-md cursor-pointer"
          type="submit"
        >
          {currState === "Sign up" ? "Create Account" : "Login Now"}
        </button>

        {/* ✅ Terms & Conditions: Only show in Sign Up step 1 */}
        {currState === "Sign up" && !isDataSubmitted && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <input type="checkbox" required />
            <p>Agree to the terms of use & privacy policy.</p>
          </div>
        )}

        {/* Toggle between Sign Up and Login */}
        <div className="flex flex-col gap-2">
          {currState === "Sign up" ? (
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <span
                onClick={() => {
                  setCurrState("Login")
                  setIsDataSubmitted(false)
                }}
                className="font-medium text-violet-500 cursor-pointer"
              >
                Login here
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Create an account{" "}
              <span
                onClick={() => setCurrState("Sign up")}
                className="font-medium text-violet-500 cursor-pointer"
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default LoginPage
