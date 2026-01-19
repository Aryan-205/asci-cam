"use client";
import useStore from "@/store/Store";
import getCameraStream from "@/utils/camera";
import processFrame from "@/utils/filter";
import React, { useRef, useEffect } from "react";

const CanvasGrayscale = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const {realCamera} = useStore();

  useEffect(() => {
    getCameraStream().then((stream) => {
      if (videoRef.current) {
        videoRef.current.srcObject = stream as MediaProvider;
      }
    });

  }, []);

  useEffect(() => {
    if (videoRef.current) {
      processFrame(videoRef, canvasRef);
    }
  }, []);

  return (
    <div className="w-full h-full relative">
      <video
        ref={videoRef}
        autoPlay
        className="w-full h-full object-cover rounded-2xl z-0"
        muted
      />
      
      {/* Visible canvas showing the processed B&W feed */}
      {
        !realCamera && (
          <canvas ref={canvasRef} className="w-full h-full object-cover rounded-2xl absolute inset-0 z-10"/>
        )
      }
    </div>
  );
};

export default CanvasGrayscale;