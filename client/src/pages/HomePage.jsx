import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import ChatContainer from '../components/ChatContainer'
import RightSidebar from '../components/RightSidebar'

const HomePage = () => {
  // State to track if a user is selected for chat
  const [selectedUser, setSelectedUser] = useState(false)

  return (
    <div className="border w-full h-screen sm:px-[15%] sm:py-[5%]">
      {/* Main container with dynamic grid layout */}
      <div
        className={`backdrop-blur-xl border-2 border-gray
        overflow-hidden h-[100%] grid grid-cols-1 relative 
        ${
          selectedUser
            // If a user is selected: 3-column layout (Sidebar, Chat, RightSidebar)
            ? "md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]"
            // If no user selected: 2-column layout (Sidebar, Chat)
            : "md:grid-cols-2"
        }`}
      >
        {/* Sidebar: List of users or navigation menu */}
        <Sidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />

        {/* ChatContainer: Main chat window */}
        <ChatContainer
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />

        {/* RightSidebar: Extra details or user info */}
        <RightSidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />
      </div>
    </div>
  )
}

export default HomePage
