"use client";
import Link from "next/link";
import { useEffect } from "react";
import MainContainer from "~/components/MainContainer";
import { getUser } from "~/redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "~/redux/store";

const Home = () => {
  const { user } = useAppSelector(state => state.auth)
  const dispatch = useAppDispatch()
  useEffect(() => {
    // const useriD = localStorage.getItem("userId")
    dispatch(getUser())
    // if (useriD) {
    // }
  }, [])

  return (
    <MainContainer>
      <main className="flex flex-col items-center justify-center flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">
          Welcome to <a href="/" className="text-blue-600">VALTURE</a>
        </h1>
        {
          user.email &&
          <h1 className="text-2xl font-bold">
            Welcome {user.username}
          </h1>
        }

        <p className="mt-3 text-2xl">
          Your gateway to the future of technology
        </p>

        <div className="flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full">
          <Link href="/about">
            <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">About &rarr;</h3>
              <p className="mt-4 text-xl">
                Learn more about Valture and what we do.
              </p>
            </div>
          </Link>

          <Link href="/technologies">
            <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">Technologies &rarr;</h3>
              <p className="mt-4 text-xl">
                Explore the technologies we specialize in.
              </p>
            </div>
          </Link>

          <Link href="/contact">
            <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">Contact &rarr;</h3>
              <p className="mt-4 text-xl">
                Get in touch with us for more information.
              </p>
            </div>
          </Link>

          <Link href="/register">
            <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">Register &rarr;</h3>
              <p className="mt-4 text-xl">
                Join our community by creating an account.
              </p>
            </div>
          </Link>

          <Link href="/login">
            <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold">Login &rarr;</h3>
              <p className="mt-4 text-xl">
                Access your account by logging in.
              </p>
            </div>
          </Link>
        </div>
      </main>

      <footer className="flex items-center justify-center w-full h-24 border-t">
        <p className="text-gray-600">
          &copy; {new Date().getFullYear()} Valture. All rights reserved.
        </p>
      </footer>
    </MainContainer>
  );
};

export default Home;
