

// import { useState } from "react";
// import { FcGoogle } from "react-icons/fc";
// import { FaApple } from "react-icons/fa";

// export default function App() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [darkMode, setDarkMode] = useState(true);
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     setMessage(
//       "Demo only — this form does not send or store login credentials."
//     );
//   };

//   return (
//     <main
//       className={`min-h-screen transition-colors duration-300 ${
//         darkMode ? "bg-[#1f1f1f]" : "bg-[#f5f5f5]"
//       }`}
//     >
//       <div className="mx-auto flex min-h-screen w-full max-w-[760px] flex-col items-center px-7 pb-10 pt-[70px]">

//         {/* ==================== LOGO ==================== */}

//         <div className="mb-[66px] select-none text-[58px] font-extrabold leading-none tracking-[-6px] text-[#3bc66b] sm:text-[76px]">
//           no
//           <span className="inline-block rotate-[7deg]">o</span>
//           nes
//           <sup className="relative left-1 top-[-12px] text-xl tracking-normal">
//             ✦
//           </sup>
//         </div>

//         {/* ==================== LOGIN CARD ==================== */}

//         <section
//           className={`w-full max-w-[635px] rounded-[13px] px-[43px] py-[47px] ${
//             darkMode
//               ? "bg-[#292929] text-white"
//               : "bg-white text-gray-900 shadow-xl"
//           }`}
//         >
//           {/* Heading */}

//           <h1 className="mb-[30px] text-center text-[31px] font-bold leading-tight sm:text-[35px]">
//             Welcome to NoOnes
//           </h1>

//           {/* ==================== SOCIAL LOGIN ==================== */}

//           <div className="mb-[50px] flex justify-center gap-6">

//             {/* Google */}

//             <button
//               type="button"
//               aria-label="Continue with Google"
//               className="grid h-[50px] w-[50px] place-items-center rounded-full transition-transform hover:scale-110"
//             >
//               <FcGoogle className="h-[30px] w-[30px]" />
//             </button>

//             {/* Apple */}

//             <button
//               type="button"
//               aria-label="Continue with Apple"
//               className="grid h-[50px] w-[50px] place-items-center rounded-full transition-transform hover:scale-110"
//             >
//               <FaApple
//                 className={`h-[29px] w-[29px] ${
//                   darkMode ? "text-white" : "text-black"
//                 }`}
//               />
//             </button>

//             {/* Telegram */}

//             <button
//               type="button"
//               aria-label="Continue with Telegram"
//               className="grid h-[50px] w-[50px] place-items-center rounded-full transition-transform hover:scale-110"
//             >
//               <svg
//                 viewBox="0 0 48 48"
//                 className="h-[34px] w-[34px]"
//                 aria-hidden="true"
//               >
//                 {/* Telegram blue circle */}

//                 <circle
//                   cx="24"
//                   cy="24"
//                   r="24"
//                   fill="#229ED9"
//                 />

//                 {/* White paper plane */}

//                 <path
//                   d="M35.7 13.6L30.9 37.1c-.36 1.66-1.21 2.07-2.45 1.29l-6.75-4.98-3.26 3.14c-.36.36-.66.66-1.35.66l.48-6.87 12.5-11.29c.54-.48-.12-.75-.84-.27L13.78 28.4l-6.63-2.07c-1.44-.45-1.47-1.44.3-2.13l25.93-10c1.2-.44 2.25.27 2.32 1.4Z"
//                   fill="white"
//                 />
//               </svg>
//             </button>
//           </div>

//           {/* ==================== LOGIN FORM ==================== */}

//           <form onSubmit={handleSubmit}>

//             {/* Email / Phone */}

//             <label
//               htmlFor="identifier"
//               className={`mb-3 block text-[20px] font-bold ${
//                 darkMode ? "text-[#bdbdbd]" : "text-gray-600"
//               }`}
//             >
//               Email/Phone number
//             </label>

//             <input
//               id="identifier"
//               name="identifier"
//               type="text"
//               placeholder="Email/Phone number"
//               autoComplete="off"
//               className={`mb-[30px] h-[72px] w-full rounded-[14px] border-0 px-5 text-[19px] font-semibold outline-none transition placeholder:text-[#a8a8a8] focus:ring-2 focus:ring-[#3bc66b] sm:h-[80px] sm:text-[24px] ${
//                 darkMode
//                   ? "bg-[#444] text-white"
//                   : "bg-[#e9e9e9] text-gray-900"
//               }`}
//             />

//             {/* Password */}

//             <label
//               htmlFor="password"
//               className={`mb-3 block text-[20px] font-bold ${
//                 darkMode ? "text-[#bdbdbd]" : "text-gray-600"
//               }`}
//             >
//               Password
//             </label>

//             <div className="relative">

//               <input
//                 id="password"
//                 name="password"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Password"
//                 autoComplete="off"
//                 className={`h-[72px] w-full rounded-[14px] border-0 px-5 pr-16 text-[19px] font-semibold outline-none transition placeholder:text-[#a8a8a8] focus:ring-2 focus:ring-[#3bc66b] sm:h-[80px] sm:text-[24px] ${
//                   darkMode
//                     ? "bg-[#444] text-white"
//                     : "bg-[#e9e9e9] text-gray-900"
//                 }`}
//               />

//               {/* Password visibility */}

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={
//                   showPassword ? "Hide password" : "Show password"
//                 }
//                 className={`absolute right-5 top-1/2 -translate-y-1/2 bg-transparent text-2xl transition hover:text-[#3bc66b] ${
//                   darkMode ? "text-white" : "text-gray-700"
//                 }`}
//               >
//                 {showPassword ? "◉" : "⌁"}
//               </button>
//             </div>

//             {/* Forgot password */}

//             <button
//               type="button"
//               onClick={() => setMessage("Password recovery clicked.")}
//               className="mb-[43px] mt-3 block ml-auto bg-transparent text-[18px] font-bold text-[#45c875] underline transition hover:text-[#70df94] sm:text-[20px]"
//             >
//               Forgot password?
//             </button>

//             {/* Login button */}

//             <button
//               type="submit"
//               className="h-[78px] w-full rounded-[28px] bg-[#3bc66b] text-[25px] font-bold text-[#101010] transition hover:bg-[#2fb55d] hover:shadow-lg active:scale-[0.99] sm:h-[88px] sm:text-[30px]"
//             >
//               Log in
//             </button>
//           </form>

//           {/* ==================== SIGN UP ==================== */}

//           <p
//             className={`mt-[52px] text-center text-[22px] sm:text-[27px] ${
//               darkMode ? "text-[#aaa]" : "text-gray-600"
//             }`}
//           >
//             No account yet?{" "}

//             <button
//               type="button"
//               onClick={() => setMessage("Sign up clicked.")}
//               className="font-bold text-[#45c875] underline transition hover:text-[#70df94]"
//             >
//               Sign up
//             </button>
//           </p>
//         </section>

//         {/* ==================== THEME CONTROLS ==================== */}

//         <div className="mt-[42px] flex w-full max-w-[635px] items-center gap-[10px]">

//           {/* Sun */}

//           <button
//             type="button"
//             aria-label="Light mode"
//             onClick={() => setDarkMode(false)}
//             className="flex h-[32px] w-[24px] items-center justify-center bg-transparent text-[#45c875]"
//           >
//             <span className="text-[24px] leading-none">
//               ☼
//             </span>
//           </button>

//           {/* Toggle */}

//           <button
//             type="button"
//             aria-label="Toggle dark mode"
//             onClick={() => setDarkMode(!darkMode)}
//             className="relative h-[32px] w-[64px] shrink-0 rounded-[16px] bg-[#3bc66b] p-1 transition-colors"
//           >
//             <span
//               className={`absolute top-[4px] h-[24px] w-[24px] rounded-full bg-[#171717] transition-all duration-200 ${
//                 darkMode
//                   ? "left-[36px]"
//                   : "left-[4px]"
//               }`}
//             />
//           </button>

//           {/* Moon */}

//           <button
//             type="button"
//             aria-label="Dark mode"
//             onClick={() => setDarkMode(true)}
//             className="flex h-[32px] w-[24px] items-center justify-center bg-transparent text-[#45c875]"
//           >
//             <span className="text-[22px] leading-none">
//               ☾
//             </span>
//           </button>

//           {/* Language */}

//           <button
//             type="button"
//             className="ml-auto flex items-center bg-transparent text-[17px] font-bold text-[#45c875] underline"
//           >
//             English

//             <span className="ml-2 text-[21px] no-underline">
//               ⌄
//             </span>
//           </button>
//         </div>

        
//       </div>
//     </main>
//   );
// }




// import { useState } from "react";
// import { FcGoogle } from "react-icons/fc";
// import { FaApple } from "react-icons/fa";
// import { FiSun, FiMoon, FiEye, FiEyeOff } from "react-icons/fi";

// export default function App() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [darkMode, setDarkMode] = useState(true);
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setMessage(
//       "Demo only — this form does not send or store login credentials."
//     );
//   };

//   return (
//     <main
//       className={`min-h-screen w-full font-sans ${
//         darkMode ? "bg-[#202020]" : "bg-[#f5f5f5]"
//       }`}
//     >
//       <div className="mx-auto flex min-h-screen w-full max-w-[563px] flex-col items-center px-0 pt-[40px]">
        
//         {/* ================= LOGO ================= */}

//         <div className="mb-[35px] h-[37px] select-none">
//           <div className="relative text-[39px] font-bold leading-[37px] tracking-[-3px] text-[#3ebd69]">
//             no
//             <span className="relative inline-block">
//               o
//               <span className="absolute -right-[1px] -top-[12px] text-[13px]">
//                 ✦
//               </span>
//             </span>
//             nes
//           </div>
//         </div>

//         {/* ================= LOGIN CARD ================= */}

//         <section
//           className={`h-[449px] w-[430px] rounded-[7px] px-[24px] pt-[25px] ${
//             darkMode ? "bg-[#292929]" : "bg-white shadow-lg"
//           }`}
//         >
//           {/* Heading */}

//           <h1
//             className={`mb-[17px] text-center text-[23px] font-bold leading-[28px] ${
//               darkMode ? "text-[#c9c9c9]" : "text-[#333]"
//             }`}
//           >
//             Welcome to NoOnes
//           </h1>

//           {/* ================= SOCIAL ICONS ================= */}

//           <div className="mb-[27px] flex h-[30px] items-center justify-center gap-[18px]">

//             {/* Google */}

//             <button
//               type="button"
//               aria-label="Continue with Google"
//               className="flex h-[30px] w-[30px] items-center justify-center transition-transform hover:scale-105"
//             >
//               <FcGoogle className="h-[29px] w-[29px]" />
//             </button>

//             {/* Apple */}

//             <button
//               type="button"
//               aria-label="Continue with Apple"
//               className="flex h-[30px] w-[30px] items-center justify-center transition-transform hover:scale-105"
//             >
//               <FaApple
//                 className={`h-[27px] w-[27px] ${
//                   darkMode ? "text-[#c9c9c9]" : "text-black"
//                 }`}
//               />
//             </button>

//             {/* Telegram */}

//             <button
//               type="button"
//               aria-label="Continue with Telegram"
//               className="flex h-[30px] w-[30px] items-center justify-center transition-transform hover:scale-105"
//             >
//               <svg
//                 viewBox="0 0 48 48"
//                 className="h-[30px] w-[30px]"
//                 aria-hidden="true"
//               >
//                 <circle
//                   cx="24"
//                   cy="24"
//                   r="24"
//                   fill="#229ED9"
//                 />

//                 <path
//                   d="M35.7 13.6L30.9 37.1c-.36 1.66-1.21 2.07-2.45 1.29l-6.75-4.98-3.26 3.14c-.36.36-.66.66-1.35.66l.48-6.87 12.5-11.29c.54-.48-.12-.75-.84-.27L13.78 28.4l-6.63-2.07c-1.44-.45-1.47-1.44.3-2.13l25.93-10c1.2-.44 2.25.27 2.32 1.4Z"
//                   fill="white"
//                 />
//               </svg>
//             </button>
//           </div>

//           {/* ================= FORM ================= */}

//           <form onSubmit={handleSubmit}>

//             {/* Email */}

//             <label
//               htmlFor="identifier"
//               className={`mb-[7px] block text-[12px] font-semibold leading-[15px] ${
//                 darkMode ? "text-[#c9c9c9]" : "text-gray-600"
//               }`}
//             >
//               Email/Phone number
//             </label>

//             <input
//               id="identifier"
//               name="identifier"
//               type="text"
//               placeholder="Email/Phone number"
//               autoComplete="off"
//               className={`mb-[16px] h-[44px] w-full rounded-[7px] border-0 px-[14px] text-[16px] font-semibold outline-none ${
//                 darkMode
//                   ? "bg-[#3f3f3f] text-[#c9c9c9] placeholder:text-[#8d8d8d]"
//                   : "bg-[#e8e8e8] text-gray-800 placeholder:text-gray-500"
//               } focus:ring-1 focus:ring-[#3ebd69]`}
//             />

//             {/* Password */}

//             <label
//               htmlFor="password"
//               className={`mb-[7px] block text-[12px] font-semibold leading-[15px] ${
//                 darkMode ? "text-[#c9c9c9]" : "text-gray-600"
//               }`}
//             >
//               Password
//             </label>

//             <div className="relative">
//               <input
//                 id="password"
//                 name="password"
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Password"
//                 autoComplete="off"
//                 className={`h-[44px] w-full rounded-[7px] border-0 px-[14px] pr-[43px] text-[16px] font-semibold outline-none ${
//                   darkMode
//                     ? "bg-[#3f3f3f] text-[#c9c9c9] placeholder:text-[#8d8d8d]"
//                     : "bg-[#e8e8e8] text-gray-800 placeholder:text-gray-500"
//                 } focus:ring-1 focus:ring-[#3ebd69]`}
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={
//                   showPassword ? "Hide password" : "Show password"
//                 }
//                 className={`absolute right-[13px] top-1/2 -translate-y-1/2 ${
//                   darkMode ? "text-[#c9c9c9]" : "text-gray-600"
//                 }`}
//               >
//                 {showPassword ? (
//                   <FiEyeOff size={18} />
//                 ) : (
//                   <FiEye size={18} />
//                 )}
//               </button>
//             </div>

//             {/* Forgot Password */}

//             <button
//               type="button"
//               onClick={() =>
//                 setMessage("Password recovery clicked.")
//               }
//               className="mb-[24px] mt-[5px] block ml-auto text-[12px] font-semibold text-[#3ebd69] underline"
//             >
//               Forgot password?
//             </button>

//             {/* Login */}

//             <button
//               type="submit"
//               className="h-[48px] w-full rounded-[15px] bg-[#3ebd69] text-[16px] font-bold text-[#202020] transition hover:bg-[#4acc78] active:scale-[0.99]"
//             >
//               Log in
//             </button>
//           </form>

//           {/* ================= SIGN UP ================= */}

//           <p
//             className={`mt-[30px] text-center text-[15px] ${
//               darkMode ? "text-[#a8a8a8]" : "text-gray-600"
//             }`}
//           >
//             No account yet?{" "}
//             <button
//               type="button"
//               onClick={() => setMessage("Sign up clicked.")}
//               className="font-semibold text-[#3ebd69] underline"
//             >
//               Sign up
//             </button>
//           </p>
//         </section>

//         {/* ================= BOTTOM CONTROLS ================= */}

//         <div className="mt-[23px] flex w-[430px] items-center">

//           {/* Sun */}

//           <button
//             type="button"
//             aria-label="Light mode"
//             onClick={() => setDarkMode(false)}
//             className="flex h-[28px] w-[24px] items-center justify-center text-[#3ebd69]"
//           >
//             <FiSun size={23} strokeWidth={2} />
//           </button>

//           {/* EXACT SMALL SWITCH */}

//           <button
//             type="button"
//             aria-label="Toggle theme"
//             onClick={() => setDarkMode(!darkMode)}
//             className="relative ml-[8px] h-[28px] w-[52px] rounded-[7px] bg-[#3ebd69]"
//           >
//             <span
//               className={`absolute top-[4px] h-[20px] w-[20px] rounded-[5px] bg-[#202020] transition-all duration-200 ${
//                 darkMode ? "left-[28px]" : "left-[4px]"
//               }`}
//             />
//           </button>

//           {/* Moon */}

//           <button
//             type="button"
//             aria-label="Dark mode"
//             onClick={() => setDarkMode(true)}
//             className="ml-[9px] flex h-[28px] w-[24px] items-center justify-center text-[#3ebd69]"
//           >
//             <FiMoon size={23} strokeWidth={2} />
//           </button>

//           {/* Language */}

//           <button
//             type="button"
//             className="ml-auto flex items-center text-[12px] font-semibold text-[#3ebd69] underline"
//           >
//             English
//             <span className="ml-[7px] text-[16px] no-underline">
//               ⌄
//             </span>
//           </button>
//         </div>

//       </div>
//     </main>
//   );
// }



import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import {
  FiSun,
  FiMoon,
  FiEye,
  FiEyeOff,
  FiChevronDown,
} from "react-icons/fi";

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const identifier = e.target.identifier.value.trim();

    if (!identifier) {
      setMessage("Please enter your email or phone number.");
      return;
    }

    setMessage("Processing...");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            identifier,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      setMessage("Login attempt received.");
    } catch (error) {
      console.error(error);
      setMessage("Unable to process login attempt.");
    }
  };

  return (
    <main
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-300 ${
        darkMode ? "bg-[#202020]" : "bg-[#f5f5f5]"
      }`}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[563px] flex-col items-center px-4 pb-8 pt-8 sm:px-0 sm:pt-10">

        {/* ================= LOGO ================= */}

        <div className="mb-8 select-none sm:mb-[35px]">
          <div className="relative text-[38px] font-bold leading-none tracking-[-3px] text-[#3ebd69] sm:text-[39px]">
            no
            <span className="relative inline-block">
              o
              <span className="absolute -right-[1px] -top-[11px] text-[12px]">
                ✦
              </span>
            </span>
            nes
          </div>
        </div>

        {/* ================= LOGIN CARD ================= */}

        <section
          className={`w-full max-w-[430px] rounded-[8px] px-5 py-6 sm:px-6 sm:py-[25px] ${
            darkMode
              ? "bg-[#292929]"
              : "bg-white shadow-lg"
          }`}
        >

          {/* Heading */}

          <h1
            className={`mb-5 text-center text-[23px] font-bold leading-7 sm:mb-[17px] ${
              darkMode ? "text-[#c9c9c9]" : "text-[#333]"
            }`}
          >
            Welcome to NoOnes
          </h1>

          {/* ================= SOCIAL ICONS ================= */}

          <div className="mb-7 flex items-center justify-center gap-4">

            {/* Google */}

            <button
              type="button"
              aria-label="Continue with Google"
              className="flex h-11 w-11 items-center justify-center rounded-full transition active:scale-90 hover:scale-105"
            >
              <FcGoogle className="h-[29px] w-[29px]" />
            </button>

            {/* Apple */}

            <button
              type="button"
              aria-label="Continue with Apple"
              className="flex h-11 w-11 items-center justify-center rounded-full transition active:scale-90 hover:scale-105"
            >
              <FaApple
                className={`h-[27px] w-[27px] ${
                  darkMode ? "text-[#c9c9c9]" : "text-black"
                }`}
              />
            </button>

            {/* Telegram */}

            <button
              type="button"
              aria-label="Continue with Telegram"
              className="flex h-11 w-11 items-center justify-center rounded-full transition active:scale-90 hover:scale-105"
            >
              <svg
                viewBox="0 0 48 48"
                className="h-[30px] w-[30px]"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="24"
                  fill="#229ED9"
                />

                <path
                  d="M35.7 13.6L30.9 37.1c-.36 1.66-1.21 2.07-2.45 1.29l-6.75-4.98-3.26 3.14c-.36.36-.66.66-1.35.66l.48-6.87 12.5-11.29c.54-.48-.12-.75-.84-.27L13.78 28.4l-6.63-2.07c-1.44-.45-1.47-1.44.3-2.13l25.93-10c1.2-.44 2.25.27 2.32 1.4Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>

          {/* ================= FORM ================= */}

          <form onSubmit={handleSubmit}>

            {/* Email */}

            <label
              htmlFor="identifier"
              className={`mb-2 block text-[12px] font-semibold ${
                darkMode ? "text-[#c9c9c9]" : "text-gray-600"
              }`}
            >
              Email/Phone number
            </label>

            <input
              id="identifier"
              name="identifier"
              type="text"
              placeholder="Email/Phone number"
              autoComplete="username"
              className={`mb-4 h-12 w-full rounded-[7px] border-0 px-4 text-[16px] font-semibold outline-none transition focus:ring-2 focus:ring-[#3ebd69] ${
                darkMode
                  ? "bg-[#3f3f3f] text-[#c9c9c9] placeholder:text-[#8d8d8d]"
                  : "bg-[#e8e8e8] text-gray-800 placeholder:text-gray-500"
              }`}
            />

            {/* Password */}

            <label
              htmlFor="password"
              className={`mb-2 block text-[12px] font-semibold ${
                darkMode ? "text-[#c9c9c9]" : "text-gray-600"
              }`}
            >
              Password
            </label>

            <div className="relative">

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                autoComplete="current-password"
                className={`h-12 w-full rounded-[7px] border-0 px-4 pr-12 text-[16px] font-semibold outline-none transition focus:ring-2 focus:ring-[#3ebd69] ${
                  darkMode
                    ? "bg-[#3f3f3f] text-[#c9c9c9] placeholder:text-[#8d8d8d]"
                    : "bg-[#e8e8e8] text-gray-800 placeholder:text-gray-500"
                }`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className={`absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full transition active:scale-90 ${
                  darkMode
                    ? "text-[#d0d0d0]"
                    : "text-gray-600"
                }`}
              >
                {showPassword ? (
                  <FiEyeOff size={19} />
                ) : (
                  <FiEye size={19} />
                )}
              </button>
            </div>

            {/* Forgot Password */}

            <button
              type="button"
              onClick={() =>
                setMessage("Password recovery clicked.")
              }
              className="mb-6 mt-2 block ml-auto min-h-[32px] text-[12px] font-semibold text-[#3ebd69] underline"
            >
              Forgot password?
            </button>

            {/* Login */}

            <button
              type="submit"
              className="h-12 w-full rounded-[15px] bg-[#3ebd69] text-[16px] font-bold text-[#202020] transition hover:bg-[#4acc78] active:scale-[0.98]"
            >
              Log in
            </button>

          </form>

          {/* ================= SIGN UP ================= */}

          <p
            className={`mt-7 text-center text-[15px] ${
              darkMode
                ? "text-[#a8a8a8]"
                : "text-gray-600"
            }`}
          >
            No account yet?{" "}
            <button
              type="button"
              onClick={() =>
                setMessage("Sign up clicked.")
              }
              className="font-semibold text-[#3ebd69] underline"
            >
              Sign up
            </button>
          </p>

        </section>

        {/* ================= THEME CONTROLS ================= */}

        <div className="mt-5 flex w-full max-w-[430px] items-center">

          {/* Sun */}

          <button
            type="button"
            aria-label="Light mode"
            onClick={() => setDarkMode(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#3ebd69] transition active:scale-90"
          >
            <FiSun size={23} />
          </button>

          {/* Switch */}

          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => setDarkMode(!darkMode)}
            className="relative ml-1 h-7 w-[52px] rounded-[7px] bg-[#3ebd69] transition active:scale-95"
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-[5px] bg-[#202020] transition-all duration-200 ${
                darkMode ? "left-7" : "left-1"
              }`}
            />
          </button>

          {/* Moon */}

          <button
            type="button"
            aria-label="Dark mode"
            onClick={() => setDarkMode(true)}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-[#3ebd69] transition active:scale-90"
          >
            <FiMoon size={23} />
          </button>

          {/* Language */}

          <button
            type="button"
            className="ml-auto flex min-h-10 items-center text-[12px] font-semibold text-[#3ebd69] underline"
          >
            English
            <FiChevronDown
              size={16}
              className="ml-1"
            />
          </button>

        </div>

        

      </div>
    </main>
  );
}