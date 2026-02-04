import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import ProfilePage from "./pages/ProfilePage";
import { Button } from "./ui/button";

const pages = [
  { path: "/", name: "Landing" },
  { path: "/login", name: "Login" },
  { path: "/signup", name: "Signup" },
  { path: "/profile", name: "Profile" },
];

function ScreenSlideMain() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = pages.findIndex((p) => p.path === location.pathname);

  const goNext = () => {
    if (currentIndex < pages.length - 1) {
      navigate(pages[currentIndex + 1].path);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      navigate(pages[currentIndex - 1].path);
    }
  };

  return (
    <div className="flex justify-center mt-0 fixed sticky mt-[20px] bg-gray-100 items-center">
      <div className="w-[320px] h-[85vh] bg-white rounded-xl shadow-lg flex flex-col">

        {/* Main Content */}
        <div className="flex-1 px-5 py-6 flex flex-col justify-end overflow-none">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </div>

        {/* Footer Navigation */}
        <footer className="bg-gray-50 flex justify-center px-6 gap-[10px] ">
          {/* Home Button */}
          <Button onClick={() => navigate("/")} className="border-none">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} 
            stroke="currentColor" className="w-[20px] text-gray">
              <path strokeLinecap="round" strokeLinejoin="round" 
              d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>

          </Button>

          {/* Previous Page */}
          <Button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="border-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} 
            stroke="currentColor" className="w-[20px] text-gray">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>

          </Button>

           {/* Page Indicator */}
          <span className="text-xs text-gray-500">
            {currentIndex + 1} of {pages.length}
          </span>

          {/* Next Page */}
          <Button
            onClick={goNext}
            disabled={currentIndex === pages.length - 1}
            className="border-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
              stroke="currentColor" className="w-[20px] text-gray">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>

          </Button>
        </footer>

      </div>
    </div>
  );
}

export default ScreenSlideMain;
