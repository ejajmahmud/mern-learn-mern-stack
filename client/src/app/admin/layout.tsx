// app/admin/layout.tsx
"use client"
import { Inter } from "next/font/google";
import "../globals.css";
import Sidebar from "~/components/Sidebar";
import { useAppDispatch, useAppSelector } from "~/redux/store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getUser } from "~/redux/slices/authSlice";

const inter = Inter({ subsets: ["latin"] });
interface AdminRootLayoutProps {
  children: React.ReactNode;
}

export default function AdminRootLayout({ children }: AdminRootLayoutProps) {
  const { user, loading } = useAppSelector(state => state.auth)
  const dispatch = useAppDispatch()
  const router = useRouter()
  useEffect(() => {
    dispatch(getUser())
  }, [])

  if (!loading && !user?.isAdmin) {
    return router.replace("/")
  }
  
  return (
    <body>
      <Sidebar />
      {children}
    </body>
  );
}
