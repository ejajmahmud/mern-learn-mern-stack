// pages/about.tsx

"use client";
import Link from "next/link";
import MainContainer from "~/components/MainContainer";

const About = () => {
  return (
    <MainContainer>
      <main className="flex flex-col items-center justify-center flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold mb-6">About Valture</h1>
        <p className="text-2xl mb-6">
          Valture is a leading technology company committed to innovation and excellence. Our mission is to create cutting-edge solutions that empower individuals and businesses around the globe.
        </p>
        <div className="text-left max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-xl mb-4">
            Founded in 2020, Valture has quickly grown to become a trusted name in the tech industry. We started with a small team of passionate innovators and have expanded to include experts in various fields, all dedicated to pushing the boundaries of technology.
          </p>
          <h2 className="text-3xl font-bold mb-4">Our Values</h2>
          <ul className="list-disc list-inside text-xl mb-4">
            <li>Innovation: We believe in the power of new ideas and technologies to change the world.</li>
            <li>Quality: Our products are designed and built to the highest standards.</li>
            <li>Customer Focus: We are dedicated to understanding and meeting our customers' needs.</li>
            <li>Integrity: We conduct our business with honesty and transparency.</li>
          </ul>
          <h2 className="text-3xl font-bold mb-4">Our Team</h2>
          <p className="text-xl mb-4">
            Our team is composed of talented professionals from diverse backgrounds, including software development, design, marketing, and customer service. We work collaboratively to deliver exceptional products and services.
          </p>
        </div>
        <Link href="/">
          <p className="mt-6 text-blue-600 hover:underline">Back to Home</p>
        </Link>
      </main>
      <footer className="flex items-center justify-center w-full h-24 border-t">
        <p className="text-gray-600">
          &copy; {new Date().getFullYear()} Valture. All rights reserved.
        </p>
      </footer>
    </MainContainer>
  );
};

export default About;
