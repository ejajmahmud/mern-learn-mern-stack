// app/MainLayout.tsx
import { useRouter } from 'next/router';
import { Providers } from "~/redux/provider";
import Navbar from "~/components/Navbar";
import Sidebar from "~/components/Sidebar";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ["latin"] });

export default function MainLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  const router = useRouter();

  return (
    <Providers>
      <body className={inter.className}>
        {router.pathname.startsWith('/admin')? <Sidebar /> : <Navbar />}
        {children}
      </body>
    </Providers>
  );
}
