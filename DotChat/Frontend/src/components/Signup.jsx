// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import { useAuth } from "../context/AuthProvider";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";
// import { BsPersonCircle } from "react-icons/bs";
// function Signup() {
//   const [previewImage, setPreviewImage] = useState("");
//   const [signupData, setSignupData] = useState({
//     avatar: "",
//   });

//   function getImage(event) {
//     event.preventDefault();
//     // getting the image
//     const uploadedImage = event.target.files[0];

//     if (uploadedImage) {
//       setSignupData({
//         ...signupData,
//         avatar: uploadedImage,
//       });
//       const fileReader = new FileReader();
//       fileReader.readAsDataURL(uploadedImage);
//       fileReader.addEventListener("load", function () {
//         setPreviewImage(this.result);
//       });
//     }
//   }
//   // &_______________________Modify_______________

//   const [authUser, setAuthUser] = useAuth();
//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();

//   // watch the password and confirm password fields
//   const password = watch("password", "");
//   const confirmPassword = watch("confirmPassword", "");

//   const validatePasswordMatch = (value) => {
//     return value === password || "Passwords do not match";
//   };

//   const onSubmit = async (data) => {
//     try {
//       const formData = new FormData();

//       formData.append("fullname", data.fullname);
//       formData.append("email", data.email);
//       formData.append("password", data.password);
//       formData.append("confirmPassword", data.confirmPassword);
//       formData.append("avatar", signupData.avatar);

//       const response = await axios.post("/api/user/signup", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       if (response.data) {
//         toast.success("Signup successful");
//       }

//       localStorage.setItem("ChatApp", JSON.stringify(response.data));
//       setAuthUser(response.data);
//     } catch (error) {
//       console.log(error);
//       if (error.response) {
//         toast.error("Error: " + error.response.data.error);
//       }
//     }
//   };
//   // const onSubmit = async (data) => {
//   //   const userInfo = {
//   //     fullname: data.fullname,
//   //     email: data.email,
//   //     password: data.password,
//   //     confirmPassword: data.confirmPassword,
//   //     avatar:data.avatar

//   //   };
//   //   // console.log(userInfo);
//   //   await axios
//   //     .post("/api/user/signup", userInfo)
//   //     .then((response) => {
//   //       if (response.data) {
//   //         toast.success("Signup successful");
//   //       }
//   //       localStorage.setItem("ChatApp", JSON.stringify(response.data));
//   //       setAuthUser(response.data);
//   //     })
//   //     .catch((error) => {
//   //       console.log(error);

//   //       if (error.response) {
//   //         toast.error("Error: " + error.response.data.error);
//   //       }
//   //     });
//   // };
//   // return (
//   //   <>
//   //     <div className="flex h-screen items-center justify-center bg-slate-600">
//   //       <form
//   //         onSubmit={handleSubmit(onSubmit)}
//   //         className="border border-white px-6 py-2 rounded-md space-y-3 w-96"
//   //       >
//   //         <h1 className="text-2xl text-center text-white">
//   //           Chat<span className="text-green-500 font-semibold">App</span>
//   //         </h1>
//   //         <h2 className="text-xl text-white font-bold text-center">Signup</h2>
//   //         <br />
//   //         {/* ************************** Imge modify********************* */}
//   //         <div>
//   //           <label htmlFor="image_uploads" className="cursor-pointer">
//   //             {previewImage ? (
//   //               <img
//   //                 className="w-24 h-24 rounded-full m-auto"
//   //                 src={previewImage}
//   //               />
//   //             ) : (
//   //               <BsPersonCircle className="w-24 h-24 rounded-full m-auto bg-black" />
//   //             )}
//   //           </label>
//   //           <input
//   //             onChange={getImage}
//   //             s
//   //             className="hidden"
//   //             type="file"
//   //             name="image_uploads"
//   //             id="image_uploads"
//   //             accept=".jpg, .jpeg, .png, .svg"
//   //           />
//   //         </div>
//   //         {/* ************************** Imge modify********************* */}

//   //         {/* Fullname */}
//   //         <label className="input input-bordered flex items-center gap-2 bg-white">
//   //           <svg
//   //             xmlns="http://www.w3.org/2000/svg"
//   //             viewBox="0 0 16 16"
//   //             fill="currentColor"
//   //             className="w-4 h-4 opacity-70 text-black"
//   //           >
//   //             <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12.735 14c.618 0 1.093-.561.872-1.139a6.002 6.002 0 0 0-11.215 0c-.22.578.254 1.139.872 1.139h9.47Z" />
//   //           </svg>
//   //           <input
//   //             type="text"
//   //             className="grow"
//   //             placeholder="Fullname"
//   //             {...register("fullname", { required: true })}
//   //           />
//   //         </label>
//   //         {errors.fullname && (
//   //           <span className="text-red-500 text-sm font-semibold">
//   //             This field is required
//   //           </span>
//   //         )}
//   //         {/* Email */}
//   //         <label className="input input-bordered flex items-center gap-2 bg-white">
//   //           <svg
//   //             xmlns="http://www.w3.org/2000/svg"
//   //             viewBox="0 0 16 16"
//   //             fill="currentColor"
//   //             className="w-4 h-4 opacity-70"
//   //           >
//   //             <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
//   //             <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
//   //           </svg>
//   //           <input
//   //             type="email"
//   //             className="grow"
//   //             placeholder="Email"
//   //             {...register("email", { required: true })}
//   //           />
//   //         </label>
//   //         {errors.email && (
//   //           <span className="text-red-500 text-sm font-semibold">
//   //             This field is required
//   //           </span>
//   //         )}

//   //         {/* Password */}
//   //         <label className="input input-bordered flex items-center gap-2">
//   //           <svg
//   //             xmlns="http://www.w3.org/2000/svg"
//   //             viewBox="0 0 16 16"
//   //             fill="currentColor"
//   //             className="w-4 h-4 opacity-70"
//   //           >
//   //             <path
//   //               fillRule="evenodd"
//   //               d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
//   //               clipRule="evenodd"
//   //             />
//   //           </svg>
//   //           <input
//   //             type="password"
//   //             className="grow"
//   //             placeholder="password"
//   //             {...register("password", { required: true })}
//   //           />
//   //         </label>
//   //         {errors.password && (
//   //           <span className="text-red-500 text-sm font-semibold">
//   //             This field is required
//   //           </span>
//   //         )}

//   //         {/*Confirm Password */}
//   //         <label className="input input-bordered flex items-center gap-2">
//   //           <svg
//   //             xmlns="http://www.w3.org/2000/svg"
//   //             viewBox="0 0 16 16"
//   //             fill="currentColor"
//   //             className="w-4 h-4 opacity-70"
//   //           >
//   //             <path
//   //               fillRule="evenodd"
//   //               d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
//   //               clipRule="evenodd"
//   //             />
//   //           </svg>
//   //           <input
//   //             type="password"
//   //             className="grow"
//   //             placeholder="confirm password"
//   //             {...register("confirmPassword", {
//   //               required: true,
//   //               validate: validatePasswordMatch,
//   //             })}
//   //           />
//   //         </label>
//   //         {errors.confirmPassword && (
//   //           <span className="text-red-500 text-sm font-semibold">
//   //             {errors.confirmPassword.message}
//   //           </span>
//   //         )}

//   //         {/* Text & Button */}
//   //         <div className="flex justify-between">
//   //           <p>
//   //             Have an account?
//   //             <Link
//   //               to="/login"
//   //               className="text-blue-500 underline cursor-pointer ml-1"
//   //             >
//   //               Login
//   //             </Link>
//   //           </p>
//   //           <input
//   //             type="submit"
//   //             value="Signup"
//   //             className="text-white bg-green-500 px-2 py-1 cursor-pointer rounded-lg"
//   //             // className="bg-gradient-to-br from-[#6a11cb] to-[#2575fc] px-2 py-1 cursor-pointer rounded-lg"
//   //           />
//   //         </div>
//   //       </form>
//   //     </div>
//   //   </>
//   // );
//   // * implement 1
//   // return (
//   //   <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
//   //     {/* Container */}
//   //     <div className="w-full max-w-md bg-[#111827] rounded-2xl shadow-2xl p-8 border border-gray-800">
//   //       {/* Logo / Title */}
//   //       <div className="text-center mb-6">
//   //         <h1 className="text-3xl font-bold text-white tracking-wide">
//   //           Chat<span className="text-indigo-500">App</span>
//   //         </h1>
//   //         <p className="text-gray-400 text-sm mt-1">Create your account ✨</p>
//   //       </div>

//   //       {/* Avatar Upload */}
//   //       <div className="flex justify-center mb-6">
//   //         <label
//   //           htmlFor="image_uploads"
//   //           className="relative cursor-pointer group"
//   //         >
//   //           {previewImage ? (
//   //             <img
//   //               src={previewImage}
//   //               className="w-24 h-24 rounded-full object-cover border-2 border-indigo-500"
//   //             />
//   //           ) : (
//   //             <BsPersonCircle className="w-24 h-24 text-gray-500" />
//   //           )}

//   //           {/* Hover overlay */}
//   //           <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white transition">
//   //             Upload
//   //           </div>

//   //           <input
//   //             onChange={getImage}
//   //             className="hidden"
//   //             type="file"
//   //             id="image_uploads"
//   //             accept=".jpg, .jpeg, .png, .svg"
//   //           />
//   //         </label>
//   //       </div>

//   //       {/* Form */}
//   //       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//   //         {/* Fullname */}
//   //         <div>
//   //           <input
//   //             type="text"
//   //             placeholder="Full name"
//   //             {...register("fullname", { required: true })}
//   //             className="w-full px-4 py-2 bg-[#1f2937] text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//   //           />
//   //           {errors.fullname && (
//   //             <p className="text-red-400 text-xs mt-1">Required</p>
//   //           )}
//   //         </div>

//   //         {/* Email */}
//   //         <div>
//   //           <input
//   //             type="email"
//   //             placeholder="Email address"
//   //             {...register("email", { required: true })}
//   //             className="w-full px-4 py-2 bg-[#1f2937] text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//   //           />
//   //           {errors.email && (
//   //             <p className="text-red-400 text-xs mt-1">Required</p>
//   //           )}
//   //         </div>

//   //         {/* Password */}
//   //         <div>
//   //           <input
//   //             type="password"
//   //             placeholder="Password"
//   //             {...register("password", { required: true })}
//   //             className="w-full px-4 py-2 bg-[#1f2937] text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//   //           />
//   //           {errors.password && (
//   //             <p className="text-red-400 text-xs mt-1">Required</p>
//   //           )}
//   //         </div>

//   //         {/* Confirm Password */}
//   //         <div>
//   //           <input
//   //             type="password"
//   //             placeholder="Confirm password"
//   //             {...register("confirmPassword", {
//   //               required: true,
//   //               validate: validatePasswordMatch,
//   //             })}
//   //             className="w-full px-4 py-2 bg-[#1f2937] text-white rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//   //           />
//   //           {errors.confirmPassword && (
//   //             <p className="text-red-400 text-xs mt-1">
//   //               {errors.confirmPassword.message}
//   //             </p>
//   //           )}
//   //         </div>

//   //         {/* Button */}
//   //         <button
//   //           type="submit"
//   //           className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 transition rounded-lg text-white font-semibold"
//   //         >
//   //           Create Account
//   //         </button>
//   //       </form>

//   //       {/* Footer */}
//   //       <p className="text-center text-gray-400 text-sm mt-6">
//   //         Already have an account?{" "}
//   //         <Link to="/login" className="text-indigo-500 hover:underline">
//   //           Sign in
//   //         </Link>
//   //       </p>
//   //     </div>
//   //   </div>
//   // );

// }

// export default Signup;

// * 2

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import { useAuth } from "../context/AuthProvider";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";
// import { BsPersonCircle, BsEnvelope, BsLock, BsPerson } from "react-icons/bs";

// function Signup() {
//   const [previewImage, setPreviewImage] = useState("");
//   const [signupData, setSignupData] = useState({ avatar: "" });
//   const [authUser, setAuthUser] = useAuth();

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();

//   function getImage(event) {
//     const uploadedImage = event.target.files[0];
//     if (uploadedImage) {
//       setSignupData({ ...signupData, avatar: uploadedImage });
//       const fileReader = new FileReader();
//       fileReader.readAsDataURL(uploadedImage);
//       fileReader.onload = () => setPreviewImage(fileReader.result);
//     }
//   }

//   const password = watch("password", "");
//   const validatePasswordMatch = (value) =>
//     value === password || "Passwords do not match";

//   const onSubmit = async (data) => {
//     try {
//       const formData = new FormData();
//       formData.append("fullname", data.fullname);
//       formData.append("email", data.email);
//       formData.append("password", data.password);
//       formData.append("confirmPassword", data.confirmPassword);
//       formData.append("avatar", signupData.avatar);

//       const response = await axios.post("/api/user/signup", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (response.data) {
//         toast.success("Account created successfully!");
//         localStorage.setItem("ChatApp", JSON.stringify(response.data));
//         setAuthUser(response.data);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.error || "Signup failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#0f172a] bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-slate-900 via-slate-800 to-slate-900 p-4">
//       {/* Main Card */}
//       <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-8">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-extrabold text-white tracking-tight">
//             Chat<span className="text-emerald-500">App</span>
//           </h1>
//           <p className="text-slate-400 mt-2 text-sm">
//             Create your account to start chatting
//           </p>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           {/* Avatar Upload */}
//           <div className="flex flex-col items-center mb-6">
//             <label
//               htmlFor="image_uploads"
//               className="relative group cursor-pointer"
//             >
//               <div className="w-24 h-24 rounded-full border-2 border-emerald-500/50 p-1 group-hover:border-emerald-400 transition-all duration-300">
//                 {previewImage ? (
//                   <img
//                     src={previewImage}
//                     alt="Preview"
//                     className="w-full h-full rounded-full object-cover"
//                   />
//                 ) : (
//                   <BsPersonCircle className="w-full h-full text-slate-500 group-hover:text-slate-400 transition-colors" />
//                 )}
//               </div>
//               <div className="absolute bottom-0 right-0 bg-emerald-500 p-1.5 rounded-full text-white shadow-lg group-hover:scale-110 transition-transform">
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-4 w-4"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 4v16m8-8H4"
//                   />
//                 </svg>
//               </div>
//             </label>
//             <input
//               onChange={getImage}
//               className="hidden"
//               type="file"
//               id="image_uploads"
//               accept="image/*"
//             />
//           </div>

//           {/* Full Name */}
//           <div className="space-y-1">
//             <div className="relative group">
//               <BsPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
//                 {...register("fullname", { required: "Name is required" })}
//               />
//             </div>
//             {errors.fullname && (
//               <p className="text-xs text-rose-500 ml-1">
//                 {errors.fullname.message}
//               </p>
//             )}
//           </div>

//           {/* Email */}
//           <div className="space-y-1">
//             <div className="relative group">
//               <BsEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
//                 {...register("email", { required: "Email is required" })}
//               />
//             </div>
//             {errors.email && (
//               <p className="text-xs text-rose-500 ml-1">
//                 {errors.email.message}
//               </p>
//             )}
//           </div>

//           {/* Password */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="space-y-1">
//               <div className="relative group">
//                 <BsLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm"
//                   {...register("password", { required: "Required" })}
//                 />
//               </div>
//             </div>

//             <div className="space-y-1">
//               <div className="relative group">
//                 <BsLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
//                 <input
//                   type="password"
//                   placeholder="Confirm"
//                   className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm"
//                   {...register("confirmPassword", {
//                     required: "Required",
//                     validate: validatePasswordMatch,
//                   })}
//                 />
//               </div>
//             </div>
//           </div>
//           {(errors.password || errors.confirmPassword) && (
//             <p className="text-xs text-rose-500 ml-1">
//               {errors.password?.message || errors.confirmPassword?.message}
//             </p>
//           )}

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-500/20 transform active:scale-[0.98] transition-all duration-200 mt-4"
//           >
//             Create Account
//           </button>

//           {/* Footer Link */}
//           <p className="text-center text-slate-400 text-sm mt-6">
//             Already have an account?{" "}
//             <Link
//               to="/login"
//               className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4 transition-colors"
//             >
//               Login
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Signup;

// * im3

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import { useAuth } from "../context/AuthProvider";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";
// import {
//   BsPersonCircle,
//   BsEnvelope,
//   BsLock,
//   BsPerson,
//   BsCamera,
// } from "react-icons/bs";

// function Signup() {
//   const [previewImage, setPreviewImage] = useState("");
//   const [signupData, setSignupData] = useState({ avatar: "" });
//   const [authUser, setAuthUser] = useAuth();

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();

//   // --- UX-Friendly Style Constants (Soft Focus and Neutral Colors) ---
//   // Inputs use a very light grey bg and only a subtle green border on focus.
//   const inputClass =
//     "w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-900 placeholder-slate-400 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-200 transition-all duration-150";
//   const iconClass =
//     "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors h-5 w-5";

//   function getImage(event) {
//     const uploadedImage = event.target.files[0];
//     if (uploadedImage) {
//       setSignupData({ ...signupData, avatar: uploadedImage });
//       const fileReader = new FileReader();
//       fileReader.readAsDataURL(uploadedImage);
//       fileReader.onload = () => setPreviewImage(fileReader.result);
//     }
//   }

//   const password = watch("password", "");
//   const validatePasswordMatch = (value) =>
//     value === password || "Passwords do not match";

//   const onSubmit = async (data) => {
//     try {
//       const formData = new FormData();
//       formData.append("fullname", data.fullname);
//       formData.append("email", data.email);
//       formData.append("password", data.password);
//       formData.append("confirmPassword", data.confirmPassword);
//       formData.append("avatar", signupData.avatar);

//       const response = await axios.post("/api/user/signup", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (response.data) {
//         toast.success("Account created! Welcome.");
//         localStorage.setItem("ChatApp", JSON.stringify(response.data));
//         setAuthUser(response.data);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.error || "Registration failed");
//     }
//   };

//   return (
//     // Body Background changed to a soft Off-White/Grey (Slate-100)
//     <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 font-sans antialiased">
//       {/* Main Card - Uses a matte, slightly transparent white finish for better eye comfort */}
//       <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden p-8 md:p-10">
//         {/* Header - Softened Contrast */}
//         <div className="text-center mb-8 flex flex-col items-center">
//           <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-50 rounded-full mb-3 shadow-inner">
//             <h1 className="text-3xl font-extrabold text-emerald-700">C</h1>
//           </div>
//           <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
//             Create Your Account
//           </h1>
//           <p className="text-slate-600 mt-1 text-sm">
//             Fill in the details to join ChatApp
//           </p>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           {/* Avatar Upload - Clean and Soft */}
//           <div className="flex flex-col items-center mb-6">
//             <label
//               htmlFor="image_uploads"
//               className="relative group cursor-pointer"
//             >
//               <div className="w-24 h-24 rounded-full border border-slate-200 p-0.5 group-hover:border-emerald-300 transition-all shadow-inner bg-slate-50">
//                 {previewImage ? (
//                   <img
//                     src={previewImage}
//                     alt="Preview"
//                     className="w-full h-full rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center border border-slate-100">
//                     <BsPerson className="w-12 h-12 text-slate-400" />
//                   </div>
//                 )}
//               </div>
//               {/* Camera Icon Overlay - Soft Accent */}
//               <div className="absolute bottom-0 right-0 bg-emerald-100 p-2 rounded-full text-emerald-700 shadow border border-white group-hover:scale-110 transition-transform">
//                 <BsCamera className="h-4 w-4" />
//               </div>
//             </label>
//             <input
//               onChange={getImage}
//               className="hidden"
//               type="file"
//               id="image_uploads"
//               accept="image/*"
//             />
//             <p className="text-xs text-slate-500 mt-2">
//               Optional: Add a profile photo
//             </p>
//           </div>

//           {/* Full Name */}
//           <div className="space-y-1 group relative">
//             <BsPerson className={iconClass} />
//             <input
//               type="text"
//               placeholder="Full Name"
//               className={inputClass}
//               {...register("fullname", { required: "Name is required" })}
//             />
//             {errors.fullname && (
//               <p className="text-xs text-rose-600 mt-1 font-medium">
//                 {errors.fullname.message}
//               </p>
//             )}
//           </div>

//           {/* Email */}
//           <div className="space-y-1 group relative">
//             <BsEnvelope className={iconClass} />
//             <input
//               type="email"
//               placeholder="Email Address"
//               className={inputClass}
//               {...register("email", { required: "Email is required" })}
//             />
//             {errors.email && (
//               <p className="text-xs text-rose-600 mt-1 font-medium">
//                 {errors.email.message}
//               </p>
//             )}
//           </div>

//           {/* Password Fields */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="group relative space-y-1">
//               <BsLock className={iconClass} />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className={`${inputClass} text-sm md:text-xs`} // Slightly smaller text on mobile
//                 {...register("password", { required: "Required" })}
//               />
//             </div>
//             <div className="group relative space-y-1">
//               <BsLock className={iconClass} />
//               <input
//                 type="password"
//                 placeholder="Confirm"
//                 className={`${inputClass} text-sm md:text-xs`}
//                 {...register("confirmPassword", {
//                   required: "Confirm Required",
//                   validate: validatePasswordMatch,
//                 })}
//               />
//             </div>
//           </div>
//           {(errors.password || errors.confirmPassword) && (
//             <p className="text-xs text-rose-600 font-medium">
//               {errors.password?.message || errors.confirmPassword?.message}
//             </p>
//           )}

//           {/* Button - Darker Emerald for better legibility */}
//           <button
//             type="submit"
//             className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl shadow-md shadow-emerald-200/60 transition-all active:scale-[0.98] mt-4 tracking-wide"
//           >
//             Create Account
//           </button>

//           {/* Footer - Clearer text */}
//           <p className="text-center text-slate-700 text-sm mt-6 pt-5 border-t border-slate-100">
//             Already have an account?{" "}
//             <Link
//               to="/login"
//               className="text-emerald-700 hover:text-emerald-800 font-bold transition-colors"
//             >
//               Log in
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Signup;

// *im4

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import { useAuth } from "../context/AuthProvider";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";
// import { BsEnvelope, BsLock, BsPerson, BsCamera } from "react-icons/bs";

// function Signup() {
//   const [previewImage, setPreviewImage] = useState("");
//   const [signupData, setSignupData] = useState({ avatar: "" });
//   const [authUser, setAuthUser] = useAuth();

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();

//   // --- Styles for Clean Look ---
//   const inputClass =
//     "w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder-gray-400 outline-none focus:border-indigo-500 focus:bg-white transition-all duration-200";
//   const iconClass =
//     "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors h-5 w-5";

//   function getImage(event) {
//     const uploadedImage = event.target.files[0];
//     if (uploadedImage) {
//       setSignupData({ ...signupData, avatar: uploadedImage });
//       const fileReader = new FileReader();
//       fileReader.readAsDataURL(uploadedImage);
//       fileReader.onload = () => setPreviewImage(fileReader.result);
//     }
//   }

//   const password = watch("password", "");
//   const validatePasswordMatch = (value) =>
//     value === password || "Passwords do not match";

//   const onSubmit = async (data) => {
//     try {
//       const formData = new FormData();
//       formData.append("fullname", data.fullname);
//       formData.append("email", data.email);
//       formData.append("password", data.password);
//       formData.append("confirmPassword", data.confirmPassword);
//       formData.append("avatar", signupData.avatar);

//       const response = await axios.post("/api/user/signup", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (response.data) {
//         toast.success("Welcome aboard!");
//         localStorage.setItem("ChatApp", JSON.stringify(response.data));
//         setAuthUser(response.data);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.error || "Signup failed");
//     }
//   };

//   return (
//     /* OUTSIDE BACKGROUND:
//       Using a sophisticated gradient with a slight radial touch for depth
//     */
//     <div className="min-h-screen flex items-center justify-center p-6 bg-[#f8fafc] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-emerald-50">
//       {/* THE SIGNUP FORM:
//         Pure White, solid background, elegant shadow
//       */}
//       <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white p-8 md:p-10 transform transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-black text-gray-900 tracking-tight">
//             Chat<span className="text-indigo-600">App</span>
//           </h1>
//           <p className="text-gray-500 mt-2 font-medium">
//             Join our global community
//           </p>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           {/* Profile Upload Section */}
//           <div className="flex justify-center mb-6">
//             <label
//               htmlFor="image_uploads"
//               className="relative cursor-pointer group"
//             >
//               <div className="w-24 h-24 rounded-full border-2 border-gray-100 p-1 group-hover:border-indigo-400 transition-all duration-300">
//                 {previewImage ? (
//                   <img
//                     src={previewImage}
//                     alt="Avatar"
//                     className="w-full h-full rounded-full object-cover shadow-sm"
//                   />
//                 ) : (
//                   <div className="w-full h-full rounded-full bg-gray-50 flex items-center justify-center">
//                     <BsPerson className="w-12 h-12 text-gray-300" />
//                   </div>
//                 )}
//               </div>
//               <div className="absolute bottom-0 right-0 bg-indigo-600 p-2 rounded-full text-white shadow-lg border-2 border-white group-hover:scale-110 transition-transform">
//                 <BsCamera className="h-4 w-4" />
//               </div>
//             </label>
//             <input
//               onChange={getImage}
//               className="hidden"
//               type="file"
//               id="image_uploads"
//               accept="image/*"
//             />
//           </div>

//           {/* Input: Fullname */}
//           <div className="relative group">
//             <BsPerson className={iconClass} />
//             <input
//               type="text"
//               placeholder="Full Name"
//               className={inputClass}
//               {...register("fullname", { required: "Name is required" })}
//             />
//             {errors.fullname && (
//               <span className="text-xs text-red-500 ml-1">
//                 {errors.fullname.message}
//               </span>
//             )}
//           </div>

//           {/* Input: Email */}
//           <div className="relative group">
//             <BsEnvelope className={iconClass} />
//             <input
//               type="email"
//               placeholder="Email Address"
//               className={inputClass}
//               {...register("email", { required: "Email is required" })}
//             />
//             {errors.email && (
//               <span className="text-xs text-red-500 ml-1">
//                 {errors.email.message}
//               </span>
//             )}
//           </div>

//           {/* Inputs: Passwords */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="relative group">
//               <BsLock className={iconClass} />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className={inputClass}
//                 {...register("password", { required: "Required" })}
//               />
//             </div>
//             <div className="relative group">
//               <BsLock className={iconClass} />
//               <input
//                 type="password"
//                 placeholder="Confirm"
//                 className={inputClass}
//                 {...register("confirmPassword", {
//                   required: "Required",
//                   validate: validatePasswordMatch,
//                 })}
//               />
//             </div>
//           </div>
//           {(errors.password || errors.confirmPassword) && (
//             <p className="text-xs text-red-500 ml-1">
//               {errors.password?.message || errors.confirmPassword?.message}
//             </p>
//           )}

//           {/* Vibrant Action Button */}
//           <button
//             type="submit"
//             className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-200 transform active:scale-[0.98] transition-all duration-200 mt-4 tracking-wide"
//           >
//             Create Account
//           </button>

//           {/* Footer Navigation */}
//           <p className="text-center text-gray-600 text-sm mt-8 border-t border-gray-50 pt-6">
//             Already a member?{" "}
//             <Link
//               to="/login"
//               className="text-indigo-600 hover:text-indigo-800 font-bold underline underline-offset-4 decoration-2 decoration-indigo-200"
//             >
//               Log in here
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Signup;

// *im5

// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import { useAuth } from "../context/AuthProvider";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";
// import { BsEnvelope, BsLock, BsPerson, BsCamera } from "react-icons/bs";

// function Signup() {
//   const [previewImage, setPreviewImage] = useState("");
//   const [signupData, setSignupData] = useState({ avatar: "" });
//   const [authUser, setAuthUser] = useAuth();

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();

//   // --- UI-Friendly Style Constants ---
//   // Form background: Soft white (slate-50)
//   // Input background: Pure white taaki wo form par "sink-in" karein
//   const inputClass =
//     "w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-800 placeholder-slate-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all duration-200 shadow-sm";
//   const iconClass =
//     "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors h-5 w-5";

//   function getImage(event) {
//     const uploadedImage = event.target.files[0];
//     if (uploadedImage) {
//       setSignupData({ ...signupData, avatar: uploadedImage });
//       const fileReader = new FileReader();
//       fileReader.readAsDataURL(uploadedImage);
//       fileReader.onload = () => setPreviewImage(fileReader.result);
//     }
//   }

//   const password = watch("password", "");
//   const validatePasswordMatch = (value) =>
//     value === password || "Passwords do not match";

//   const onSubmit = async (data) => {
//     try {
//       const formData = new FormData();
//       formData.append("fullname", data.fullname);
//       formData.append("email", data.email);
//       formData.append("password", data.password);
//       formData.append("confirmPassword", data.confirmPassword);
//       formData.append("avatar", signupData.avatar);

//       const response = await axios.post("/api/user/signup", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       if (response.data) {
//         toast.success("Welcome! Account created.");
//         localStorage.setItem("ChatApp", JSON.stringify(response.data));
//         setAuthUser(response.data);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.error || "Signup failed");
//     }
//   };

//   return (
//     /* OUTSIDE BACKGROUND: Deepened to Slate-200 for better contrast with the form */
//     <div className="min-h-screen flex items-center justify-center p-6 bg-slate-400 shadow-inner">
//       {/* THE SIGNUP FORM: Changed from Pure White to Soft White (slate-50) */}
//       <div className="w-full max-w-md bg-slate-50 rounded-[2rem] shadow-2xl shadow-slate-400/50 border border-white- p-8 md:p-10 transform transition-all duration-300">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-black text-slate-800 tracking-tight">
//             Chat<span className="text-indigo-600">App</span>
//           </h1>
//           <p className="text-slate-500 mt-2 font-medium">Create your account</p>
//         </div>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           {/* Profile Upload Section */}
//           <div className="flex justify-center mb-6">
//             <label
//               htmlFor="image_uploads"
//               className="relative cursor-pointer group"
//             >
//               <div className="w-24 h-24 rounded-full border-2 border-slate-200 p-1 group-hover:border-indigo-400 transition-all duration-300 bg-white">
//                 {previewImage ? (
//                   <img
//                     src={previewImage}
//                     alt="Avatar"
//                     className="w-full h-full rounded-full object-cover"
//                   />
//                 ) : (
//                   <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center">
//                     <BsPerson className="w-12 h-12 text-slate-300" />
//                   </div>
//                 )}
//               </div>
//               <div className="absolute bottom-0 right-0 bg-indigo-600 p-2 rounded-full text-white shadow-lg border-2 border-slate-50">
//                 <BsCamera className="h-4 w-4" />
//               </div>
//             </label>
//             <input
//               onChange={getImage}
//               className="hidden"
//               type="file"
//               id="image_uploads"
//               accept="image/*"
//             />
//           </div>

//           {/* Fullname */}
//           <div className="relative group">
//             <BsPerson className={iconClass} />
//             <input
//               type="text"
//               placeholder="Full Name"
//               className={inputClass}
//               {...register("fullname", { required: "Name is required" })}
//             />
//             {errors.fullname && (
//               <span className="text-xs text-rose-500 ml-1">
//                 {errors.fullname.message}
//               </span>
//             )}
//           </div>

//           {/* Email */}
//           <div className="relative group">
//             <BsEnvelope className={iconClass} />
//             <input
//               type="email"
//               placeholder="Email Address"
//               className={inputClass}
//               {...register("email", { required: "Email is required" })}
//             />
//             {errors.email && (
//               <span className="text-xs text-rose-500 ml-1">
//                 {errors.email.message}
//               </span>
//             )}
//           </div>

//           {/* Passwords */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div className="relative group">
//               <BsLock className={iconClass} />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 className={inputClass}
//                 {...register("password", { required: "Required" })}
//               />
//             </div>
//             <div className="relative group">
//               <BsLock className={iconClass} />
//               <input
//                 type="password"
//                 placeholder="Confirm"
//                 className={inputClass}
//                 {...register("confirmPassword", {
//                   required: "Required",
//                   validate: validatePasswordMatch,
//                 })}
//               />
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 active:scale-[0.98] transition-all mt-4"
//           >
//             Sign Up
//           </button>

//           {/* Footer */}
//           <p className="text-center text-slate-600 text-sm mt-8 pt-6 border-t border-slate-200">
//             Already have an account?{" "}
//             <Link
//               to="/login"
//               className="text-indigo-600 font-bold hover:underline"
//             >
//               Log in
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Signup;

// *im 6
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { BsEnvelope, BsLock, BsPerson, BsCamera } from "react-icons/bs";

function Signup() {
  const [previewImage, setPreviewImage] = useState("");
  const [signupData, setSignupData] = useState({ avatar: "" });
  const [authUser, setAuthUser] = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password", "");
  const validatePasswordMatch = (value) =>
    value === password || "Passwords do not match";

  // Reusable Tailwind Classes for consistency
  const inputClass =
    "w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-slate-800 placeholder-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all duration-200 shadow-sm";
  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors h-5 w-5";

  function getImage(event) {
    const uploadedImage = event.target.files[0];
    if (uploadedImage) {
      setSignupData({ ...signupData, avatar: uploadedImage });
      const fileReader = new FileReader();
      fileReader.readAsDataURL(uploadedImage);
      fileReader.onload = () => setPreviewImage(fileReader.result);
    }
  }

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("fullname", data.fullname);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("confirmPassword", data.confirmPassword);
      formData.append("avatar", signupData.avatar);

      const response = await axios.post("/api/user/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data) {
        toast.success("Account created successfully!");
        localStorage.setItem("ChatApp", JSON.stringify(response.data));
        setAuthUser(response.data);
      }
    } catch (error) {
      toast.error(error.response?.data?.error || "Signup failed");
    }
  };

  return (
    // OUTSIDE BACKGROUND: Deep slate to provide contrast
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-200">
      {/* SIGNUP CARD: Soft White (Slate-50) - Not harsh pure white */}
      <div className="w-full max-w-md bg-slate-50 rounded-[2.5rem] shadow-2xl shadow-slate-400/40 border border-white p-8 md:p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">
            Dot<span className="text-emerald-500">Chat</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Join our community ✨
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Avatar Upload */}
          <div className="flex justify-center mb-6">
            <label
              htmlFor="image_uploads"
              className="relative cursor-pointer group"
            >
              <div className="w-24 h-24 rounded-full border-2 border-emerald-100 p-1 group-hover:border-emerald-400 transition-all duration-300 bg-white shadow-inner">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center">
                    <BsPerson className="w-12 h-12 text-slate-300" />
                  </div>
                )}
              </div>
              {/* HALKA GREEN CAMERA ICON */}
              <div className="absolute bottom-0 right-0 bg-emerald-500 p-2 rounded-full text-white shadow-lg border-2 border-slate-50 group-hover:scale-110 transition-transform">
                <BsCamera className="h-4 w-4" />
              </div>
            </label>
            <input
              onChange={getImage}
              className="hidden"
              type="file"
              id="image_uploads"
              accept="image/*"
            />
          </div>

          {/* Full Name */}
          <div className="relative group">
            <BsPerson className={iconClass} />
            <input
              type="text"
              placeholder="Full Name"
              className={inputClass}
              {...register("fullname", { required: "Name is required" })}
            />
          </div>

          {/* Email */}
          <div className="relative group">
            <BsEnvelope className={iconClass} />
            <input
              type="email"
              placeholder="Email Address"
              className={inputClass}
              {...register("email", { required: "Email is required" })}
            />
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative group">
              <BsLock className={iconClass} />
              <input
                type="password"
                placeholder="Password"
                className={inputClass}
                {...register("password", { required: true })}
              />
            </div>
            <div className="relative group">
              <BsLock className={iconClass} />
              <input
                type="password"
                placeholder="Confirm"
                className={inputClass}
                {...register("confirmPassword", {
                  required: true,
                  validate: validatePasswordMatch,
                })}
              />
            </div>
          </div>

          {/* SOFT GREEN BUTTON */}
          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-200 transform active:scale-[0.98] transition-all duration-200 mt-4"
          >
            Create Account
          </button>

          {/* Footer Link - Green Accent */}
          <p className="text-center text-slate-600 text-sm mt-8 pt-6 border-t border-slate-200">
            Already a member?{" "}
            <Link
              to="/login"
              className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
