import React, { HTMLAttributes } from 'react'

const AdminContainer = ({
  children,
  className
}: Readonly<{
  children: React.ReactNode;
  className?: HTMLAttributes<HTMLElement>
}>) => {
  return (
    <main className={`min-h-screen pl-60 flex flex-col items-center justify-center bg-gray-100 ${className}`}>{children}</main>
  )
}

export default AdminContainer