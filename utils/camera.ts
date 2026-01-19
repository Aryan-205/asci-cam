"use client";

export default async function getCameraStream() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 1280,height: 720, facingMode: "user" },
    });
    return stream;
  } catch (err) {
    console.error("Error accessing camera:", err);
  }
};