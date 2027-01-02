import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Outlet } from "react-router";
import AsideNav from "./components/AsideNav";
import TopNav from "./components/TopNav";

const DashboardLayout = () => {
  const { mode } = useSelector((store) => store.mode);
  const [topSearch, setTopSearch] = useState("");
  const [isAsideOpen, setIsAsideOpen] = useState(false);

  const toggleAside = () => setIsAsideOpen((prev) => !prev);
  const closeAside = () => setIsAsideOpen(false);

  // Light mode body class

  useEffect(() => {
    if (mode === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [mode]);

  useEffect(() => {
    try {
      const savedDensity = localStorage.getItem("teamsync-density");
      if (savedDensity === "compact") {
        document.documentElement.dataset.density = "compact";
      }
      if (localStorage.getItem("teamsync-reduce-motion") === "true") {
        document.documentElement.dataset.reduceMotion = "true";
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return (
    <div className="mx-auto w-full max-w-[2000px] min-h-screen lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <aside className="lg:self-start lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-gray-500 lg:pt-2 lg:px-0.5">
        <AsideNav isOpen={isAsideOpen} closeAside={closeAside} />
      </aside>

      <main className="min-w-0 flex flex-col lg:gap-2 pb-2 lg:pb-4">
        <TopNav
          topSearch={topSearch}
          setTopSearch={setTopSearch}
          toggleAside={toggleAside}
        />

        <div className="max-[420px]:px-2 px-[clamp(8px,2.8vw,20px)] sm:px-[clamp(8px,1.5vw,30px)]  md:px-[clamp(15px,2.1%,30px)] lg:px-2.75 xl:px-4.5">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
