import React from 'react'

function ProfilePage() {
const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="w-[300px] min-h-[500px] flex flex-col items-center justify-center fixed">
    <div className="h-[40px] font-semibold">
      <h4>Account Settings</h4>
    </div>
    <div className="mt-3 bg-whitesmoke flex-1 p-[14px]">
      <div className="flex items-center gap-3">
        <img
          src="/src/assets/girlPic.jpg"
          alt="Profile"
          className="w-[60px] rounded-full object-cover"
        />

        <div className="profile-info">
          <p className="text-sm font-bold text-[#222]">{user?.fullName}</p>
          <p className="text-xs text-[#777]">{user?.email}</p>
        </div>
      </div>

      {/* <div className="font-lato text-[17px] text-[#7a7a7a] mb-5 leading-[1.4]"> */}
        <p className="text-xs text-[#555] ">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
        <div className="border-t border-dashed border-[#aaa]"></div>
      </div>
    </div>
  // </div>
  )
}

export default ProfilePage