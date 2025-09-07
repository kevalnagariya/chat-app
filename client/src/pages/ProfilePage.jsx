import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import assets from '../assets/assets'

const ProfilePage = () => {
  // State to store the selected profile image file
  const [selectedImg, setSelectedImg] = useState(null)

  // React Router hook for navigation
  const navigate = useNavigate()

  // State for name and bio input fields (default values given)
  const [name, setName] = useState("Keval")
  const [bio, setBio] = useState("Hi I using Quick Chat")

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    // TODO: Save profile details to backend or local storage
    // For now, redirect user to Home page after saving
    navigate('/')
  }

  return (
    <div
      className="min-h-screen bg-cover bg-no-repeat flex
      items-center justify-center"
    >
      {/* Main container with glass effect and responsive layout */}
      <div
        className="w-5/6 max-w-2xl backdrop-blur-2xl text-gray-300
        border-gray-600 flex items-center justify-between max-sm:flex-col-reverse
        rounded-lg"
      >
        {/* ---------- Profile Update Form ---------- */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 p-10 flex-1"
        >
          <h3 className="text-lg">Profile Details</h3>

          {/* Upload Profile Image */}
          <label
            htmlFor="avatar"
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              onChange={(e) => setSelectedImg(e.target.files[0])} // Set selected image in state
              type="file"
              id="avatar"
              accept=".png, .jpg, .jpeg"
              hidden
            />
            <img
              src={
                selectedImg
                  ? URL.createObjectURL(selectedImg) // Show preview of selected image
                  : assets.avatar_icon // Default avatar icon
              }
              alt=""
              className={`w-20 h-20 ${selectedImg && "rounded-full"}`} // Round image if uploaded
            />
            uploaded profile image
          </label>

          {/* Name Input Field */}
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            required
            placeholder="Your name"
            className="p-2 border border-gray-500 rounded-md
            focus:outline-none focus:ring-2 focus:ring-violet-500"
            type="text"
          />

          {/* Bio Textarea Field */}
          <textarea
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            placeholder="Write profile bio"
            required
            className="p-2 border border-gray-500 rounded-md
            focus:outline-none focus:ring-2 focus:ring-violet-500"
            rows={4}
          ></textarea>

          {/* Save Button */}
          <button
            type="submit"
            className="bg-gradient-to-l from-purble-400 to-violet-600
            text-white p-2 rounded-full text-lg cursor-pointer"
          >
            save
          </button>
        </form>

        {/* Side Image (App Logo) */}
        <img
          className="max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10"
          src={assets.logo_icon}
          alt=""
        />
      </div>
    </div>
  )
}

export default ProfilePage
