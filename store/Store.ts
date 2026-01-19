import { create } from "zustand";

interface Store {
  glowLightColor: string;
  setGlowLightColor: (color: string) => void;
  glowLightWidth: number;
  setGlowLightWidth: (width: number) => void;
  realCamera: boolean;
  setRealCamera: (real: boolean) => void;
}

const useStore = create<Store>((set) => {
  return {
    glowLightColor: '#ffffff',
    setGlowLightColor: (color: string) => {
      set({ glowLightColor: color });
    },
    glowLightWidth: 32,
    setGlowLightWidth: (width: number) => {
      set({ glowLightWidth: width });
    },
    realCamera: false,
    setRealCamera: (real: boolean) => {
      set({ realCamera: real });
    }
  }
})

export default useStore;