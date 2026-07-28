"use client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import MainContainer from "~/components/MainContainer";
import { apis } from "~/constants/apis";
import api from "~/network/api";
import { setUserId, storeToken } from "~/redux/slices/authSlice";
import { useAppDispatch } from "~/redux/store";

interface ValuesState {
  email: string;
  password: string;
  [key: string]: string; // Index signature
}

const Login = () => {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const [values, setValues] = useState<ValuesState>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<ValuesState>>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // Clear the error when user starts typing
    setSuccessMessage("");
  };

  const validate = (): boolean => {
    const newErrors: Partial<ValuesState> = {};
    if (!values.email) newErrors.email = "Email is required";
    if (!values.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrors({});
    if (!validate()) return;
    setLoading(true);
    try {
      const response = await api.post(apis.login, {
        email: values.email,
        password: values.password,
      });

      if (response?.status === 200) {
        const { data } = response;
        dispatch(storeToken(data.token))
        dispatch(setUserId(data.userId))
        setSuccessMessage("Login successful!");
        router.replace("/")
      } else {
        setErrors({...errors, submit: "Login failed" });
      }
    } catch (error: any) {
      console.error(
        "There was an error!",
        error.response?.data ?? error.message
      );
      setErrors({ ...errors, submit: error.response?.data ?? "Login failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainContainer>
      <form
        onSubmit={handleSubmit}
        className="my-10 max-w-lg w-full bg-white p-6 rounded shadow-md"
      >
        <h2 className="font-bold text-2xl mb-4 text-center">Login</h2>
        <div className="inputs flex flex-col gap-4">
          {Object.keys(values).map((item, index) => (
            <div key={index} className="flex flex-col">
              <label className="capitalize text-sm mb-1">{item}</label>
              <input
                name={item}
                value={values[item]}
                onChange={handleChange}
                type={
                  item === "password" || item === "confirmPassword"
                    ? "password"
                    : "text"
                }
                placeholder={item}
                autoComplete="off"
                className={`px-3 py-2 border rounded ${
                  errors[item] ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors[item] && (
                <span className="text-red-500 text-sm">{errors[item]}</span>
              )}
            </div>
          ))}
        </div>
        <div className="button mt-6">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-500/80 text-white px-4 py-2 rounded"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
        {errors.submit && (
          <div className="text-red-500 mt-4">{errors.submit}</div>
        )}
        {successMessage && (
          <div className="text-green-500 mt-4">{successMessage}</div>
        )}
      </form>
    </MainContainer>
  );
};

export default Login;
