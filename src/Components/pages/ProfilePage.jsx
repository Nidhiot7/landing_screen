import React from 'react'

function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="w-[300px] min-h-[500px] bg-[#ffffff] flex flex-col items-center justify-center fixed">
      {/* <div className="w-full ml-[30px]"> */}
        <p className='w-full ml-[30px]'>Account Settings</p>
      {/* </div> */}
      <div className="mt-2 flex-1 p-[12px] bg-[#E7F2EF] border-t-3 border-[#e6e6e6]">

        <div className="flex items-center gap-3">
          <img src="/src/assets/girlPic.jpg" alt="Profile" className="w-[60px] rounded-full"/>

          <h4>{user?.fullName}</h4>
          <p>{user?.email}</p>
        </div>

        <p className="text-[#555] ">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
      <div>
        <div className="border-t border-dashed border-[#aaa] mb-[250px] w-[295px]"></div>
      </div>
    </div>

  )
}

export default ProfilePage