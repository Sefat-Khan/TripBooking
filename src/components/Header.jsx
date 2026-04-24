import { useEffect } from "react";

export default function Header() {
  useEffect(() => {
    const menuBtn = document.getElementById("menu-btn");
    const menu = document.getElementById("menu");
    const closeBtn = document.getElementById("close-menu");
    const overlay = document.getElementById("overlay");

    if (!menuBtn || !menu || !closeBtn || !overlay) return;

    menuBtn.addEventListener("click", () => {
      menu.classList.remove("translate-x-full");
      menu.classList.add("translate-x-0");
      overlay.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    });

    closeBtn.addEventListener("click", () => {
      menu.classList.remove("translate-x-0");
      menu.classList.add("translate-x-full");
      overlay.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    });

    overlay.addEventListener("click", () => {
      menu.classList.add("translate-x-full");
      overlay.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    });

    {
      /* JavaScript for header */
    }

    let lastScroll = 0;

    const mainHeader = document.getElementById("mainHeader");
    const upperHeader = document.getElementById("upper-header");
    const lowerHeader = document.getElementById("lower-header");

    window.addEventListener("scroll", () => {
      let currentScroll = window.pageYOffset;

      // Case 1: At very top → show both
      if (currentScroll === 0) {
        mainHeader.style.transform = "translateY(0)";
        upperHeader.style.transform = "translateY(0)";
        lowerHeader.style.transform = "translateY(0)";
        lowerHeader.classList.remove("margin");
      }

      // Case 2: Scroll DOWN → hide both
      else if (currentScroll > lastScroll) {
        mainHeader.style.transform = "translateY(-100%)";
      }

      // Case 3: Scroll UP → show only lower header
      else {
        mainHeader.style.transform = "translateY(0)";
        upperHeader.style.transform = "translateY(-100%)";
        lowerHeader.style.transform = "translateY(0)";
        lowerHeader.classList.add("margin");
      }

      lastScroll = currentScroll;
    });
  }, []);

  return (
    <div>
      <div
        id="mainHeader"
        className="sticky top-0 left-0 right-0 z-50 transition-all duration-500 ease w-full"
      >
        <div
          id="upper-header"
          className="bg-[#183396] md:block hidden py-2 text-center"
        >
          <p className="text-white">
            Autodesigner 2.0 is here. The most popular UI generator just got
            even better!
          </p>
        </div>
        <div
          id="lower-header"
          className="bg-black/50 flex items-center justify-between px-4 md:px-16 py-2"
        >
          <div>
            <img src="logo.svg" alt="logo" />
          </div>

          {/* Desktop menu */}

          <nav className="text-white hidden lg:block">
            <ul className="flex gap-x-8 items-center">
              <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                <a href="#">Home</a>
              </li>
              <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                <a href="#">Tools</a>
              </li>
              <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                <a href="#">Hotels</a>
              </li>
              <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                <a href="#">Blog</a>
              </li>
              <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                <a href="#">About</a>
              </li>
              <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                <a href="#">Contact</a>
              </li>
            </ul>
          </nav>
          <div className=" gap-x-4 items-center hidden lg:flex">
            <div className="flex gap-2 items-center text-white">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.4942 11.5167L14.0608 14.0833M13.25 7C13.25 8.6576 12.5915 10.2473 11.4194 11.4194C10.2473 12.5915 8.6576 13.25 7 13.25C5.3424 13.25 3.75268 12.5915 2.58058 11.4194C1.40848 10.2473 0.75 8.6576 0.75 7C0.75 5.3424 1.40848 3.75268 2.58058 2.58058C3.75268 1.40848 5.3424 0.75 7 0.75C8.6576 0.75 10.2473 1.40848 11.4194 2.58058C12.5915 3.75268 13.25 5.3424 13.25 7"
                  className="bg-transparent p-2 border-none focus:outline-none text-white"
                />
              </svg>
            </div>
          </div>
          <div className="hidden lg:block">
            <button className="rounded-full px-6 py-[6px] text-white hover:text-[#FAB326] bg-[#fab325] hover:bg-white duration-300 cursor-pointer">
              Sign In
            </button>
          </div>

          <button id="menu-btn" className="open-menu lg:hidden">
            <img src="menu_icon.svg" alt="menu" />
          </button>
        </div>

        {/* Mobile menu */}

        <div className="lg:hidden relative">
          {/* dark overlay */}

          <div
            id="overlay"
            className="fixed inset-0 bg-black/50  hidden z-40"
          ></div>

          {/* menu */}

          <div
            id="menu"
            className="fixed top-0 right-0 overflow-y-auto h-screen w-[240px]  bg-[#1B1B1B]/60 text-white 
         transform translate-x-full transition-transform duration-300 ease-in-out z-50 px-8 py-4"
          >
            <div className="flex flex-col gap-8 items-start">
              <div>
                <ul className="flex flex-col gap-y-4 items-start py-4">
                  <li>
                    <i id="close-menu" className="fa-solid fa-x"></i>
                  </li>
                  <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                    <a href="#">Home</a>
                  </li>
                  <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                    <a href="#">Tools</a>
                  </li>
                  <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                    <a href="#">Hotels</a>
                  </li>
                  <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                    <a href="#">Blog</a>
                  </li>
                  <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                    <a href="#">About</a>
                  </li>
                  <li className="hover:text-[#FAB326] duration-300 font-semibold cursor-pointer">
                    <a href="#">Contact</a>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-4 items-start">
                <div className="flex gap-2 items-center text-white">
                  <img src="search.svg" alt="search" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="bg-transparent p-2 border-none focus:outline-none text-white"
                  />
                </div>
              </div>
              <button className="rounded-full px-6 py-[6px] text-white hover:text-[#FAB326] bg-[#fab325] hover:bg-white duration-300 cursor-pointer">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
