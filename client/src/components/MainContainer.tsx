import React, { HTMLAttributes } from 'react'

const MainContainer = ({
  children,
  className
}: Readonly<{
  children: React.ReactNode;
  className?: HTMLAttributes<HTMLElement>
}>) => {
  return (
    <main className={`pt-16 min-h-screen flex flex-col items-center justify-center bg-gray-100 ${className}`}>{children}</main>
  )
}

export default MainContainer