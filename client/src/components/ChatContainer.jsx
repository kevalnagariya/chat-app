import React, { useEffect, useRef } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessageTime } from '../lib/utils'

const ChatContainer = ({ selectedUser, setSelectedUser }) => {
  // Ref to scroll to the bottom of chat
  const scrollEnd = useRef()

  // Scroll to the latest message when component mounts
  useEffect(() => {
    if (scrollEnd.current) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return selectedUser ? (
    // If a user is selected, show the chat container
    <div className="h-full overflow-scroll relative backdrop-blur-lg">
      {/* Header Section: User Info & Actions */}
      <div className="flex items-center gap-3 py-3 mx-4 border-b border-stone-500">
        {/* User profile image (currently hardcoded to Martin) */}
        <img src={assets.profile_martin} alt="" className="w-8 rounded-full" />

        {/* User name with online indicator */}
        <p className="flex-1 text-lg text-white flex items-center gap-2">
          Martin Johnson
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
        </p>

        {/* Back arrow (visible on mobile) */}
        <img
          onClick={() => setSelectedUser(null)} // Deselect user on click
          src={assets.arrow_icon}
          alt=""
          className="md:hidden max-w-7"
        />

        {/* Help icon (hidden on mobile) */}
        <img src={assets.help_icon} alt="" className="max-md:hidden max-w-5" />
      </div>

      {/* ----- Chat Messages Area ----- */}
      <div
        className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6"
      >
        {messagesDummyData.map((msg, index) => (
          <div
            key={index}
            className={`flex items-end gap-2 justify-end 
              ${msg.senderId !== "680f50e4f10f3cd28382ecf9" && "flex-row-reverse"}`}
          >
            {/* Message content: Image or Text */}
            {msg.image ? (
              // If the message contains an image
              <img
                src={msg.image}
                alt=""
                className="max-w-[230px] border border-gray-700 rounded-lg overflow-hidden mb-8"
              />
            ) : (
              // If the message contains text
              <p
                className={`p-2 max-w-[200px] md:text-sm font-light rounded-lg mb-8 break-all 
                bg-violet-500/30 text-white 
                ${
                  msg.senderId === "680f50e4f10f3cd28382ecf9"
                    ? "rounded-br-none" // Sent by current user
                    : "rounded-bl-none" // Received from other user
                }`}
              >
                {msg.text}
              </p>
            )}

            {/* Sender Info & Time */}
            <div className="text-center text-xs">
              <img
                src={msg.senderId === "680f50e4f10f3cd28382ecf9" ? assets.avatar_icon : assets.profile_martin}
                alt=""
                className="w-7 rounded-full"
              />
              <p className="text-gray-500">
                {formatMessageTime(msg.createdAt)}
              </p>
            </div>
          </div>
        ))}

        {/* Scroll anchor to keep view at the bottom */}
        <div ref={scrollEnd}></div>
      </div>

      {/* ------ Bottom Input Area ------ */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3">
        {/* Message input with file upload */}
        <div className="flex-1 flex items-center bg-gray-100/12 px-3 rounded-full">
          <input
            type="text"
            placeholder="Send a message"
            className="flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400"
          />
          {/* Hidden file input for image upload */}
          <input type="file" id="image" accept="image/png,image/jpeg" hidden />
          <label htmlFor="image">
            <img
              src={assets.gallery_icon}
              alt=""
              className="w-5 mr-2 cursor-pointer"
            />
          </label>
        </div>

        {/* Send button */}
        <img src={assets.send_button} alt="" className="w-7 cursor-pointer" />
      </div>
    </div>
  ) : (
    // If no user is selected, show placeholder message
    <div
      className="flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden"
    >
      <img src={assets.logo_icon} className="max-w-16" alt="" />
      <p className="text-lg font-medium text-white">Chat anytime, anywhere</p>
    </div>
  )
}

export default ChatContainer
