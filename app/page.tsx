"use client";
import { useState } from "react";
import { GoSidebarExpand } from "react-icons/go";
import Sidebar from "@/components/Sidebar";
import { AnimatePresence } from "motion/react";
import useStore from "@/store/Store";
import { Camera } from "lucide-react";
import CanvasGrayScale from "@/components/CanvasGrayScale";

export default function Home() {
  const [showSidebar, setShowSidebar] = useState(false);
  const {glowLightWidth, glowLightColor} = useStore()

  return (
    <div className="h-screen w-full flex">
      <div
        style={{
          backgroundColor: glowLightColor, 
          padding: glowLightWidth + 'px'}} 
        className="w-full h-full flex justify-center items-center relative bg-neutral-100"
      >
        {
          !showSidebar && (
            <button
              className="absolute top-16 right-16 z-20 cursor-pointer hover:scale-110 transition-all duration-300 bg-white rounded-lg p-2"
              onClick={()=>setShowSidebar(!showSidebar)}
            >
              <GoSidebarExpand/>
            </button>
          )
        }
        <div className="flex flex-col gap-2 w-full h-full">
          <CanvasGrayScale />
        </div>


        <div className="absolute bottom-0 w-full h-20 flex justify-center items-center">
          <button className="bg-white rounded-lg p-2">
            <Camera />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {showSidebar && <Sidebar setShowSidebar={setShowSidebar}/>}
      </AnimatePresence>
    </div>
  )
}