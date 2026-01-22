export default function processFrame(
  videoRef: React.RefObject<HTMLVideoElement>, 
  canvasRef: React.RefObject<HTMLCanvasElement>,
): number {
  const video = videoRef.current;
  const canvas = canvasRef.current;

  if (video && canvas && video.readyState === 4) {
    const ctx = canvas.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D;

    // Match canvas size to video size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // 2. Draw current video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // 3. Get raw pixel data
    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = frame.data;

    // 4. Loop through pixels and convert to grayscale
    // Data is arranged as [R, G, B, A, R, G, B, A, ...]
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      // Standard grayscale formula: 0.3R + 0.59G + 0.11B
      const gray = 0.3 * r + 0.59 * g + 0.11 * b;

      // const threshold = 100; 

      // const value = gray > threshold ? 0 : 255;

      // data[i] = value;     // R
      // data[i + 1] = value; // G
      // data[i + 2] = value;

      // inside the loop
      data[i] = 255 - r;     // R
      data[i + 1] = 255 - g; // G
      data[i + 2] = 255 - b; // B
      data[i + 3] = 255; // A

    }

    // 5. Put processed pixels back onto the canvas
    ctx.putImageData(frame, 0, 0);
  }

  return requestAnimationFrame(() => processFrame(videoRef, canvasRef));
};