"use client";
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React, { useState } from 'react'

const Sidebar = () => {
  const pathname = usePathname();

  const [menu, setMenu] = useState(false)

  const sidebarData = [
    { title: "Users", path: "/admin/users" },
    { title: "Contacts", path: "/admin/contacts" }
  ];

  return (
    <div className='fixed w-60 bg-gray-500 h-screen flex flex-col py-4'>
      <Link href={"/admin"} className='text-white px-4 text-3xl font-bold'>VALTURE</Link>
      <nav className='mt-8 flex flex-col gap-4 text-xl'>
      {sidebarData.map(({ title, path }, index) => {
          const active = pathname === path;
          return (
            <Link
              key={index}
              onClick={() => setMenu(false)}
              href={path}
              className="cursor-pointer px-4"
            >
              <p
                className={`duration-200 hover:text-gray-700 ${
                  active ? "text-gray-700 font-bold" : "text-gray-100"
                }`}
              >
                {title}
              </p>
            </Link>
          );
        })}
      </nav>
    </div>
  )
}

export default Sidebar