// import axios from "axios";
// import React from "react";
// import { useForm } from "react-hook-form";
// import { useAuth } from "../context/AuthProvider";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";

// function Login() {
//   const [authUser, setAuthUser] = useAuth();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   const onSubmit = (data) => {
//     const userInfo = {
//       email: data.email,
//       password: data.password,
//     };
//     // console.log(userInfo);
//     axios
//       .post("/api/user/login", userInfo)
//       .then((response) => {
//         if (response.data) {
//           toast.success("Login successful");
//         }
//         localStorage.setItem("ChatApp", JSON.stringify(response.data));
//         setAuthUser(response.data);
//       })
//       .catch((error) => {
//         if (error.response) {
//           toast.error("Error: " + error.response.data.error);
//         }
//       });
//   };
//   return (
//     <>
//       <div className="flex h-screen items-center justify-center">
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="border border-white px-6 py-2 rounded-md space-y-3 w-96"
//         >
//           <h1 className="text-2xl text-center">
//             Chat<span className="text-green-500 font-semibold">App</span>
//           </h1>
//           <h2 className="text-xl text-white font-bold">Login</h2>
//           <br />

//           {/* Email */}
//           <label className="input input-bordered flex items-center gap-2">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 16 16"
//               fill="currentColor"
//               className="w-4 h-4 opacity-70"
//             >
//               <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
//               <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
//             </svg>
//             <input
//               type="text"
//               className="grow"
//               placeholder="Email"
//               {...register("email", { required: true })}
//             />
//           </label>
//           {errors.email && (
//             <span className="text-red-500 text-sm font-semibold">
//               This field is required
//             </span>
//           )}
//           {/* Password */}
//           <label className="input input-bordered flex items-center gap-2">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 16 16"
//               fill="currentColor"
//               className="w-4 h-4 opacity-70"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             <input
//               type="password"
//               className="grow"
//               placeholder="password"
//               {...register("password", { required: true })}
//             />
//           </label>
//           {errors.password && (
//             <span className="text-red-500 text-sm font-semibold">
//               This field is required
//             </span>
//           )}
//           {/* Text & Button */}
//           <div className="flex justify-between">
//             <p>
//               New user?
//               <Link
//                 to="/signup"
//                 className="text-blue-500 underline cursor-pointer ml-1"
//               >
//                 Signup
//               </Link>
//             </p>
//             <input
//               type="submit"
//               value="Login"
//               className="text-white bg-green-500 px-2 py-1 cursor-pointer rounded-lg"
//             />
//           </div>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Login;

// *im2

import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BsEnvelope, BsLock } from "react-icons/bs";

function Login() {
  const [authUser, setAuthUser] = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Reusable Tailwind Classes (Signup se match karne ke liye)
  const inputClass =
    "w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-800 placeholder-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all duration-200 shadow-sm";
  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors h-5 w-5";

  const onSubmit = (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    axios
      .post("/api/user/login", userInfo)
      .then((response) => {
        if (response.data) {
          toast.success("Welcome back!");
          localStorage.setItem("ChatApp", JSON.stringify(response.data));
          setAuthUser(response.data);
        }
      })
      .catch((error) => {
        if (error.response) {
          toast.error("Error: " + error.response.data.error);
        }
      });
  };

  return (
    // OUTSIDE BACKGROUND: Deep slate
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-200">
      {/* LOGIN CARD: Soft White (Slate-50) */}
      <div className="w-full max-w-md bg-slate-50 rounded-[2.5rem] shadow-2xl shadow-slate-400/40 border border-white p-8 md:p-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">
            Dot<span className="text-emerald-500">Chat</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Please login to your account
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email Field */}
          <div className="space-y-1">
            <div className="relative group">
              <BsEnvelope className={iconClass} />
              <input
                type="email"
                placeholder="Email Address"
                className={inputClass}
                {...register("email", { required: "Email is required" })}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-500 ml-1 font-medium italic">
                {errors.email.message || "This field is required"}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="relative group">
              <BsLock className={iconClass} />
              <input
                type="password"
                placeholder="Password"
                className={inputClass}
                {...register("password", { required: "Password is required" })}
              />
            </div>
            {errors.password && (
              <p className="text-xs text-rose-500 ml-1 font-medium italic">
                {errors.password.message || "This field is required"}
              </p>
            )}
          </div>

          {/* SOFT GREEN LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 transform active:scale-[0.98] transition-all duration-200 mt-4"
          >
            Login
          </button>

          {/* Footer Link - Signup link with Green Accent */}
          <div className="text-center mt-8 pt-6 border-t border-slate-200">
            <p className="text-slate-600 text-sm">
              New here?{" "}
              <Link
                to="/signup"
                className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors ml-1"
              >
                Create an account
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
