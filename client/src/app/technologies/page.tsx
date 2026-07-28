// pages/technologies.tsx

"use client";
import Link from "next/link";
import MainContainer from "~/components/MainContainer";

const Technologies = () => {
  const techs = [
    { name: 'React', description: 'A JavaScript library for building user interfaces', link: 'https://reactjs.org/' },
    { name: 'Next.js', description: 'A React framework for production', link: 'https://nextjs.org/' },
    { name: 'React Native', description: 'A framework for building native apps using React', link: 'https://reactnative.dev/' },
    { name: 'JavaScript', description: 'A programming language that conforms to the ECMAScript specification', link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
    { name: 'TypeScript', description: 'A superset of JavaScript that adds static types', link: 'https://www.typescriptlang.org/' },
    { name: 'Node.js', description: 'A JavaScript runtime built on Chrome\'s V8 JavaScript engine', link: 'https://nodejs.org/' },
  ];

  return (
    <MainContainer>
      <main className="flex flex-col items-center justify-center flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold mb-6">Technologies We Use</h1>
        <p className="text-2xl mb-6">
          At Valture, we leverage cutting-edge technologies to deliver high-quality products and services.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl">
          {techs.map((tech, index) => (
            <a key={index} href={tech.link} target="_blank" rel="noopener noreferrer" className="p-6 text-left border w-80 rounded-xl hover:text-blue-600 focus:text-blue-600">
              <h3 className="text-2xl font-bold mb-2">{tech.name} &rarr;</h3>
              <p className="text-xl">{tech.description}</p>
            </a>
          ))}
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

export default Technologies;
