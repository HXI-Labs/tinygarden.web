"use client";

import React, { Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { track } from "@vercel/analytics";
// import { useSearchParams } from "next/navigation";
import PostHogTracker from "./components/PostHogTracker";

const GlobeComp = dynamic(() => import("./components/globe"), { ssr: false });

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  // const searchParams = useSearchParams();
  // const ref = searchParams.get("ref");

  // useEffect(() => {
  //   if (ref) {
  //     track("Referral", { ref });
  //   }
  // }, [ref]);

  return (
    <div
      style={{
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundImage:
          "url(/bg1.webp), radial-gradient(circle farthest-side at 50% 20%,rgba(204,252,126,.1),rgba(204,252,126,0) 81%)",
      }}
      className="bg-black flex flex-col items-center justify-start no-scrollbar max-h-screen overflow-hidden"
    >
      <div className="relative w-full flex flex-col items-center justify-between pt-8 ">
        <div className="w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-48">
          <div className="w-full flex flex-row items-center justify-between gap-3 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-48 z-30">
            <div className="flex justify-center items-center gap-1">
              <Image
                src="/logo.png"
                alt="fren fren logo"
                width={110}
                height={90}
                priority
                className="animate-fade-in"
              />
              <div className="px-1 py-0.5 text-gray-300 text-[6px] border rounded-full">
                LIVE
              </div>
            </div>

            <div className="">
              <button
                onClick={toggleMenu}
                className="relative w-8 h-8 focus:outline-none block md:hidden"
              >
                <div
                  className={`bg-white h-1 w-full rounded transition-all duration-300 transform ${isOpen ? "rotate-45 translate-y-2" : "translate-y-0"
                    }`}
                />
                <div
                  className={`bg-white h-1 w-full rounded transition-all duration-300 transform ${isOpen ? "-rotate-45 translate-y-1" : "translate-y-2"
                    }`}
                />
              </button>
              {isOpen && (
                <div
                  className={`flex md:hidden ${isOpen ? "animate-fade-in" : "animate-fade-out"
                    }`}
                >
                  <div className="absolute top-[100px] right-0 w-full h-[140px] z-50 px-8">
                    <div className="p-[3px] bg-gradient-to-b from-[#07F269] to-green-800 rounded-[42px]">
                      <div className="flex flex-col items-start justify-center h-fit gap-5 bg-black rounded-[40px] px-5 py-7">
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5 }}
                          className=""
                        >
                          <Link
                            className="text-5xl text-[#07F269] hover:text-green-300 font-bold sugar"
                            href="mailto:info@fren.ing"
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
                            className="text-5xl text-[#07F269] hover:text-green-300 font-bold sugar"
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
                            className="text-5xl text-[#07F269] hover:text-green-300 font-bold sugar"
                            href="/privacy"
                          >
                            privacy
                          </Link>
                        </motion.div>

                        <div className="w-full flex flex-row items-center justify-center gap-1 md:gap-3 md:-mt-10">
                          <div
                            onClick={() => {
                              window.open(
                                "https://apps.apple.com/app/id6740598014"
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
                                "https://play.google.com/store/apps/details?id=com.deadalus.zone"
                              );
                            }}
                            className="w-[50%] flex flex-row items-center justify-center gap-2 text-white text-sm font-bold bg-zinc-900 rounded-full px-5 md:px-8 py-3 cursor-pointer hover:bg-zinc-800"
                          >
                            <img
                              src="https://assets-global.website-files.com/65421ba658d708c99608a56e/6542299964ad9975e20c0b7a_Google-p-500.png"
                              alt="apple"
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
                  className="text-sm text-[#07F269] hover:text-green-300 font-bold"
                  href="mailto:hello@jelo.app"
                >
                  Contact
                </Link>
                <Link
                  className="text-sm text-[#07F269] hover:text-green-300 font-bold"
                  href="/terms"
                >
                  Terms
                </Link>
                <Link
                  className="text-sm text-[#07F269] hover:text-green-300 font-bold"
                  href="/privacy"
                >
                  Privacy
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
            <div className="scale-75 mt-32 md:scale-100 text-white font-bold mb-2 flex flex-col relative w-fit flex justify-center items-center">
              <Link href="https://forms.gle/BM1zLMZbVAhCXHJT6" className="w-fit flex flex-col items-center justify-center bg-[#1c1c1c] border border-[#2c2c2c] backdrop-blur-md text-white/80 text-xs rounded-full px-4 py-2">
                Become an ambassador🌎
              </Link>
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="flex">
                  <span className="px-2 text-[60px] md:text-[120px] sugar">
                    CONNECT,
                  </span>
                  <span className="px-2 text-[60px] md:text-[120px] sugar md:-mt-0">
                    ENGAGE
                  </span>
                </div>
                <div className="px-2 text-[60px] md:text-[120px] sugar -mt-10 md:-mt-24">
                  ANONYMOUSLY
                </div>
              </div>
              <div className="px-2 text-[12px] md:text-[18px] -mt-2 md:-mt-10 relative md:w-[50%]">
                Discover bustling hotspots🔥, local conversations💭, events🎟️,
                and stories💔 happening right in your neighborhood! Never miss
                what people are talking about in your city again!
              </div>
            </div>

            <div className="flex flex-row items-center justify-center gap-1 md:gap-3 md:mt-5 z-50">
              <Link
                onClick={() => {
                  // 
                }}
                href={"https://apps.apple.com/app/id6740598014"}
                className="w-[140px] md:w-[160px] h-12 bg-white bg-opacity-10 backdrop-blur-md hover:bg-zinc-800 rounded-full flex items-center justify-center"
              >
                <div className="flex flex-row items-center justify-center gap-2 text-white text-sm font-bold">
                  <img
                    src="https://assets-global.website-files.com/65421ba658d708c99608a56e/654228aa78aa799e4b6caac9_Apple-p-500.png"
                    alt="apple"
                    className="w-[20px]"
                  />
                  <text>App Store</text>
                </div>
              </Link>
              <Link
                onClick={() => {
                  // 
                }}
                href={
                  "https://play.google.com/store/apps/details?id=com.deadalus.zone"
                }
                className="w-[140px] md:w-[160px] h-12 bg-white bg-opacity-10 backdrop-blur-md hover:bg-zinc-800 rounded-full flex items-center justify-center"
              >
                <div className="flex flex-row items-center justify-center gap-2 text-white text-sm font-bold">
                  <img
                    src="https://assets-global.website-files.com/65421ba658d708c99608a56e/6542299964ad9975e20c0b7a_Google-p-500.png"
                    alt="apple"
                    className="w-[20px]"
                  />
                  Play Store
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
        {/* MAP */}
        <div className="-mt-44">
          <GlobeComp />
        </div>
        {/* FAQs */}
        {/* <FAQ /> */}


      </div>

      {/* <PostHogTracker /> */}
    </div>

  );
};

export default App;
