"use client";
import { CgMenuRightAlt } from "react-icons/cg";
import { IoClose } from "react-icons/io5";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "~/redux/store";
import { resetAuthSlice } from "~/redux/slices/authSlice";
import { keys } from "~/utils/keys";

const Navbar = () => {
  const { user } = useAppSelector((state) => state.auth);
  const token = localStorage.getItem(keys.token)
  const dispatch = useAppDispatch()
  const router = useRouter()

  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  const navLinkData = [
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Technologies", path: "/technologies" },
    { title: "Contact", path: "/contact" },
    { title: "Register", path: "/register", isButton: true },
    { title: "Login", path: "/login", isButton: true },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    dispatch(resetAuthSlice())
    router.refresh()
    setMenu(false)
  }

  return (
    <div className="fixed w-screen h-16 px-5 md:px-14 bg-gray-300/60 backdrop-blur-3xl flex justify-between items-center">
      <h1 className="font-bold text-xl cursor-pointer hover:scale-105 duration-200">
        VALTURE
      </h1>

      <div
        onClick={() => setMenu((prev) => !prev)}
        className="md:hidden select-none"
        aria-label="Toggle menu"
        aria-expanded={!menu ? "true" : "false"}
      >
        {menu ? (
          <IoClose className="text-xl font-bold" />
        ) : (
          <CgMenuRightAlt className="text-xl font-bold" />
        )}
      </div>

      {/* Responsive navlinks */}
      <nav
        className={`navLink fixed top-16 md:top-0 ${
          menu ? "right-0" : "right-[-400px] md:right-0"
        } md:relative flex flex-col md:flex-row md:items-center md:space-x-5 text-lg font-medium transition-all duration-200 bg-gray-400 md:bg-transparent p-6 md:p-0`}
      >
        {navLinkData.map(({ title, path, isButton }, index) => {
          const active = pathname === path;
          return (
            !isButton && (
              <Link
                key={index}
                onClick={() => setMenu(false)}
                href={path}
                className="cursor-pointer group"
              >
                <p
                  className={`duration-200 text-gray-500 hover:text-gray-700 ${
                    active ? "text-gray-700 font-bold" : ""
                  }`}
                >
                  {title}
                </p>
              </Link>
            )
          );
        })}
        {!token?.length ? (
          navLinkData.map(({ title, path, isButton }, index) => {
            return (
              isButton && (
                <Link key={index} href={path} onClick={() => setMenu(false)}>
                  <div
                    className={`duration-200 cursor-pointer border-2 rounded-xl hover:rounded px-5 border-gray-700 flex justify-center items-center md:mt-0 ${
                      index + 1 === navLinkData.length ? "" : "mt-4 md:ml-4"
                    }`}
                  >
                    {title}
                  </div>
                </Link>
              )
            );
          })
        ) : (
          <button onClick={handleLogout}>
            <div
              className={`duration-200 cursor-pointer border-2 rounded-xl hover:rounded px-5 border-gray-700 flex justify-center items-center md:mt-0 mt-4 md:ml-4`}
            >
              Logout
            </div>
          </button>
        )}
      </nav>
    </div>
  );
};
export default Navbar;
