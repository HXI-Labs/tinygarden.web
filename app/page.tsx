"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div
      style={{
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
      className="bg-white flex flex-col items-center justify-start min-h-screen overflow-auto"
    >
      <div className="relative w-full flex flex-col items-center justify-between pt-8 h-screen">
        <div className="w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-48">
          <div className="w-full flex flex-row items-center justify-between gap-3 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-48 z-30">
            <div className="flex justify-center items-center gap-1">
              <Image
                src="/logo.png"
                alt="tinygarden logo"
                width={140}
                height={90}
                priority
                className="animate-fade-in"
              />
            </div>

            <div className="">
              <button
                onClick={toggleMenu}
                className="relative w-8 h-8 focus:outline-none block md:hidden"
              >
                <div
                  className={`bg-white h-1 w-full rounded transition-all duration-300 transform ${
                    isOpen ? "rotate-45 translate-y-2" : "translate-y-0"
                  }`}
                />
                <div
                  className={`bg-white h-1 w-full rounded transition-all duration-300 transform ${
                    isOpen ? "-rotate-45 translate-y-1" : "translate-y-2"
                  }`}
                />
              </button>
              {isOpen && (
                <div
                  className={`flex md:hidden ${
                    isOpen ? "animate-fade-in" : "animate-fade-out"
                  }`}
                >
                  <div className="absolute top-[100px] right-0 w-full h-[240px] z-50 px-8">
                    <div className="p-[3px] bg-gradient-to-b from-[#07F269] to-green-800 rounded-[42px]">
                      <div className="flex flex-col items-start justify-center h-fit gap-5 bg-black rounded-[40px] px-5 py-7">
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                          className=""
                        >
                          <Link
                            className="text-5xl text-[#000] hover:text-green-300 font-bold tifo-venezia"
                            href="mailto:hello@tinygarden.app"
                          >
                            contact
                          </Link>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                          className=""
                        >
                          <Link
                            className="text-5xl text-[#000] hover:text-green-300 font-bold tifo-venezia"
                            href="/terms"
                          >
                            terms
                          </Link>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                          className=""
                        >
                          <Link
                            className="text-5xl text-[#000] hover:text-green-300 font-bold tifo-venezia"
                            href="/privacy"
                          >
                            privacy
                          </Link>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                          className=""
                        >
                          <Link
                            className="text-5xl text-[#000] hover:text-green-300 font-bold tifo-venezia"
                            href="/support"
                          >
                            support
                          </Link>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                          className=""
                        >
                          <Link
                            className="text-5xl text-[#000] hover:text-green-300 font-bold tifo-venezia"
                            href="/eula"
                          >
                            eula
                          </Link>
                        </motion.div>

                        <div className="w-full flex flex-row items-center justify-center gap-2 md:gap-3 md:-mt-10">
                          <div
                            onClick={() => {
                              window.open(
                                "https://apps.apple.com/gh/app/tinygarden-grow-happy-plants/id6754847686"
                              );
                            }}
                            className="w-[50%] flex flex-row items-center justify-center gap-2 text-white text-sm font-bold bg-zinc-900 rounded-full px-5 md:px-8 py-3 cursor-pointer hover:bg-zinc-800"
                          >
                            <img
                              src="https://assets-global.website-files.com/65421ba658d708c99608a56e/654228aa78aa799e4b6caac9_Apple-p-500.png"
                              alt="apple"
                              className="w-[20px]"
                            />
                          </div>
                          <div
                            onClick={() => {
                              window.open(
                                "https://forms.gle/YOUR_WAITLIST_FORM",
                                "_blank"
                              );
                            }}
                            className="w-[50%] flex flex-row items-center justify-center gap-2 text-white text-sm font-bold bg-zinc-900 rounded-full px-5 md:px-8 py-3 cursor-pointer hover:bg-zinc-800"
                          >
                            <img
                              src="https://assets-global.website-files.com/65421ba658d708c99608a56e/6542299964ad9975e20c0b7a_Google-p-500.png"
                              alt="android"
                              className="w-[20px]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div className="flex flex-row gap-5 hidden md:flex">
                <Link
                  className="text-sm text-[#000] hover:text-green-300 font-bold"
                  href="mailto:hello@tinygarden.app"
                >
                  Contact
                </Link>
                <Link
                  className="text-sm text-[#000] hover:text-green-300 font-bold"
                  href="/support"
                >
                  Support
                </Link>
                <Link
                  className="text-sm text-[#000] hover:text-green-300 font-bold"
                  href="/terms"
                >
                  Terms
                </Link>
                <Link
                  className="text-sm text-[#000] hover:text-green-300 font-bold"
                  href="/privacy"
                >
                  Privacy
                </Link>
                <Link
                  className="text-sm text-[#000] hover:text-green-300 font-bold"
                  href="/eula"
                >
                  EULA
                </Link>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className=" relative z-10 text-center mb-8 w-full flex flex-col items-center justify-center -top-24 md:top-0"
          >
            <div className="scale-75 mt-32 md:scale-100 text-[#000] font-bold mb-2 flex flex-col relative w-fit flex justify-center items-center">
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="px-2 text-[120px] md:text-[150px] font-black leading-none">
                  Grow happy
                </div>
                <div className="px-2 text-[120px] md:text-[150px] font-black md:-mt-10 -mb-1">
                  plants
                </div>
              </div>
              <div className="px-2 text-[22px] md:text-[18px] mt-4 md:mt-8 relative md:w-[50%] text-center text-black">
                Transform your space into a thriving garden. Care for your
                plants with love, track their growth, and watch them flourish.
                Every plant deserves attention and care.
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3 md:my-10 z-50 mb-10">
              <Link
                href={
                  "https://apps.apple.com/gh/app/tinygarden-grow-happy-plants/id6754847686"
                }
                className="w-[140px] md:w-[160px] h-12 bg-zinc-900 backdrop-blur-md hover:bg-zinc-800 rounded-full flex items-center justify-center"
              >
                <div className="flex flex-row items-center justify-center gap-2 text-white text-sm font-bold">
                  <img
                    src="https://assets-global.website-files.com/65421ba658d708c99608a56e/654228aa78aa799e4b6caac9_Apple-p-500.png"
                    alt="apple"
                    className="w-[20px]"
                  />
                  <span>App Store</span>
                </div>
              </Link>
              <Link
                href="https://forms.gle/AdCtE7p4uPXTaYA16"
                target="_blank"
                className="w-[160px] md:w-[180px] h-12 bg-zinc-900 backdrop-blur-md hover:bg-zinc-800 rounded-full flex items-center justify-center"
              >
                <div className="flex flex-row items-center justify-center gap-2 text-white text-sm font-bold">
                  <img
                    src="https://assets-global.website-files.com/65421ba658d708c99608a56e/6542299964ad9975e20c0b7a_Google-p-500.png"
                    alt="android"
                    className="w-[20px]"
                  />
                  <span>Join Waitlist</span>
                </div>
              </Link>
            </div>

            <div className="flex flex-col items-center justify-center gap-2">
              <img src="/phone.png" alt="globe" className="w-[300px]" />
            </div>

            <div className="flex flex-flex items-center justify-center gap-2 my-10">
              <Link
                href="https://x.com/tinygardenapp"
                target="_blank"
                className="text-sm text-[#000] hover:text-green-800 font-bold"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M17.53 3H21.25L14.31 10.62L22.48 21H16.16L11.16 14.53L5.47 21H1.75L9.07 12.85L1.17 3H7.65L12.22 8.91L17.53 3ZM16.39 19.19H18.18L7.18 4.71H5.27L16.39 19.19Z" />
                </svg>
              </Link>
              <Link
                href="https://instagram.com/tinygarden.app"
                target="_blank"
                className="text-sm text-[#000] hover:text-green-800 font-bold"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <circle cx="17.5" cy="6.5" r="1.5" />
                </svg>
              </Link>
            </div>

            <div className="flex flex-flex items-center justify-center gap-2 mb-10 text-sm text-zinc-500">
              &copy; {new Date().getFullYear()} TinyGarden by{" "}
              <a
                href="https://hxilabs.com/"
                target="_blank"
                className="text-zinc-900 hover:text-green-800"
              >
                HXI Labs
              </a>
              . All rights reserved.
            </div>
          </motion.div>
        </div>
      </div>
      {/* <PostHogTracker /> */}
    </div>
  );
};

export default App;
