// pages/contact.tsx

"use client";
import { useState } from "react";
import Link from "next/link";
import { apis } from "~/constants/apis";
import api from "~/network/api";
import { useAppSelector } from "~/redux/store";
import MainContainer from "~/components/MainContainer";

interface FormValues {
  username: string;
  email: string;
  message: string;
  [key: string]: string; // Index signature
}

const Contact = () => {
  const { user } = useAppSelector(state => state.auth)
  const [values, setValues] = useState<FormValues>({
    username: user.username ?? "",
    email: user.email ?? "",
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Clear the error when user starts typing
    setSuccessMessage("");
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormValues> = {};
    if (!values.username) newErrors.username = 'User name is required';
    if (!values.email) newErrors.email = 'Email is required';
    if (!values.message) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrors({});
    if (!validate()) return;
    setLoading(true);
    try {
      // Replace with your API endpoint
      await api.post(apis.contact, values);
      setSuccessMessage('Your message has been sent!');
      setValues({ ...values, message: '' });
    } catch (error: any) {
      console.error('There was an error!', error.response?.data?.message ?? error.message);
      setErrors({ ...errors, submit: error.response?.data?.message ?? 'Failed to send message' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainContainer>
      <main className="flex flex-col items-center justify-center flex-1 text-center mt-10">
        <h1 className="text-6xl font-bold mb-6">Contact Us</h1>
        <form onSubmit={handleSubmit} className="my-10 max-w-lg w-full bg-white p-6 rounded shadow-md">
          <div className="inputs flex flex-col gap-4">
            <div className="flex flex-col">
              <label className="text-sm mb-1">User Name</label>
              <input
                name="username"
                value={values.username}
                onChange={handleChange}
                type="text"
                placeholder="User Name"
                autoComplete="off"
                className={`px-3 py-2 border rounded ${errors.username ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.username && <span className="text-red-500 text-sm">{errors.username}</span>}
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">Email</label>
              <input
                name="email"
                value={values.email}
                onChange={handleChange}
                type="email"
                placeholder="Email"
                autoComplete="off"
                className={`px-3 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
            </div>
            <div className="flex flex-col">
              <label className="text-sm mb-1">Message</label>
              <textarea
                name="message"
                value={values.message}
                onChange={handleChange}
                placeholder="Your message"
                className={`px-3 py-2 border rounded ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.message && <span className="text-red-500 text-sm">{errors.message}</span>}
            </div>
          </div>
          <div className="button mt-6">
            <button type="submit" className="bg-green-500 hover:bg-green-500/80 text-white px-4 py-2 rounded" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </div>
          {errors.submit && <div className="text-red-500 mt-4">{errors.submit}</div>}
          {successMessage && <div className="text-green-500 mt-4">{successMessage}</div>}
        </form>
        <Link href="/">
          <p className="mt-2 mb-6 text-blue-600 hover:underline">Back to Home</p>
        </Link>
        <section className="w-[99vw] my-6">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.962154420108!2d72.86092467595971!3d21.233349280467753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f791f7d91a1%3A0x247808356f6e8396!2sTechCureindia!5e0!3m2!1sen!2sin!4v1717650260863!5m2!1sen!2sin"
            width="100%"
            height="450"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>
      <footer className="flex items-center justify-center w-full h-24 border-t">
        <p className="text-gray-600">
          &copy; {new Date().getFullYear()} Valture. All rights reserved.
        </p>
      </footer>
    </MainContainer>
  );
};

export default Contact;
