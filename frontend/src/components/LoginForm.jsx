import { useRef, useState } from 'react';
import ErrorMsg from './ErrorMsg';

// Regex for Email validation
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function LoginForm({ setOnSuccess, setIsLoading }) {
  // to toggle password to show and hide
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // error states
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    serverErr: '',
  });

  // using for focusing on error
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();

    // Setting to default states
    setErrors((prevState) => ({
      ...prevState,
      serverErr: '',
      email: '',
      password: '',
    }));
    setOnSuccess((prevState) => ({
      ...prevState,
      data: {},
      isDialogOpen: false,
    }));

    // Checking errors for email field
    if (!formData.email || !emailRegex.test(formData.email)) {
      setErrors((prevState) => ({
        ...prevState,
        email: 'Please enter a valid email address',
      }));

      // focus on email error
      emailRef.current?.focus();
      return;
    }

    // Checking errors for password field
    if (!formData.password || formData.password.length < 8) {
      setErrors((prevState) => ({
        ...prevState,
        password:
          formData.password.length < 8
            ? 'Password must contain atleast 8 characters'
            : 'Please enter a valid password',
      }));

      // focus on email error
      passwordRef.current?.focus();
      return;
    }

    try {
      // triggering load state while fetching data
      setIsLoading(true);

      // setting error states to default
      setErrors((prevState) => ({
        ...prevState,
        email: '',
        password: '',
        serverErr: '',
      }));

      // fetching data from backend
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      // throwing error if request rejected
      if (!res.ok) {
        throw new Error(data?.message || 'Something went wrong');
      }

      // assigning user data
      if (res.ok)
        setOnSuccess((prevState) => ({
          ...prevState,
          data: data?.user,
          isDialogOpen: true,
        }));
    } catch (err) {
      console.error(err);
      // Setting errors from server side
      setErrors((prevState) => ({
        ...prevState,
        serverErr: err.message,
      }));
      // emailRef.current?.focus();
    } finally {
      // setting loading state to default
      setIsLoading(false);
    }
  }
  return (
    <form
      className="space-y-5 border border-white/30 p-4 w-[95%] sm:w-96 rounded  bg-gray-900"
      onSubmit={handleSubmit}
      // getting rid of browsers default error on invalid field
      onInvalid={(e) => e.preventDefault()}
    >
      <h1 className="text-center text-2xl font-semibold text-white">
        Login Form
      </h1>
      <div className=" space-y-3 p-5 rounded">
        {/* actual values / data */}
        <div className="text-gray-600 text-center text-sm">
          <p>Email Id : test@example.com</p>
          <p>PW : 123456789</p>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm/6 font-medium text-white"
          >
            Email :
          </label>
          <input
            name="email"
            id="email"
            type="email"
            ref={emailRef}
            className={`block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1  placeholder:text-gray-500 focus:-outline-offset-2 focus:outline-2 focus:outline-indigo-500 outline-white/10 sm:text-sm/6 ${
              errors.email
                ? 'focus:outline-red-500 focus-visible:outline-red-500'
                : ' '
            }`}
            onChange={(e) =>
              setFormData((prevState) => ({
                ...prevState,
                email: e.target.value,
              }))
            }
          />

          <ErrorMsg errMsg={errors.email} />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-sm/6 font-medium text-white"
          >
            Password :
          </label>
          <div className="flex items-center gap-0.5">
            <input
              name="password"
              id="password"
              // showing password by setting type to text if showPassword true else default to password type
              type={showPassword ? 'text' : 'password'}
              ref={passwordRef}
              className={`block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:-outline-offset-2 focus:outline-2  sm:text-sm/6 ${
                errors.password
                  ? 'focus:outline-red-500 focus-visible:outline-red-500'
                  : 'focus:outline-indigo-500'
              }`}
              onChange={(e) =>
                setFormData((prevState) => ({
                  ...prevState,
                  password: e.target.value,
                }))
              }
            />
            <button
              // type="button" because form thinks as submit button, so preventing from such behavior
              type="button"
              className={` px-2 py-1.5 bg-white/5 text-white rounded-md outline-1 outline-white/10 -outline-offset-1 cursor-pointer ${
                !showPassword ? 'line-through' : ''
              }`}
              // toggle show and hide password
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </button>
          </div>

          <ErrorMsg errMsg={errors.password} />
        </div>

        {/* Showing server side errors */}

        <ErrorMsg errMsg={errors.serverErr} />

        <div className="pt-4">
          <button
            type="submit"
            className="rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold text-white focus-visible:outline-offset-2 focus-visible:outline-indigo-500 w-full cursor-pointer"
          >
            Login
          </button>
        </div>
      </div>
    </form>
  );
}

export default LoginForm;
