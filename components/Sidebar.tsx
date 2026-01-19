import { motion } from 'framer-motion' // Using standard framer-motion import
import { Button } from './ui/button'
import { GoSidebarCollapse } from 'react-icons/go'
import useStore from '@/store/Store'
import { Slider } from './ui/slider'
import { Input } from './ui/input'
import { Switch } from './ui/switch'

export default function Sidebar({setShowSidebar}: {setShowSidebar: (show: boolean) => void}) {

  const {
    glowLightColor, 
    setGlowLightColor, 
    glowLightWidth, 
    setGlowLightWidth, 
    realCamera, 
    setRealCamera
  } = useStore()

  return (
    <motion.div 
      initial={{ x: "100%" }}    // Start off-screen to the right
      animate={{ x: 0 }}         // Slide into view
      exit={{ x: "100%" }}       // Slide back out to the right
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="h-screen w-60 bg-white p-2 flex flex-col overflow-y-auto relative"
    >
      <Button 
        onClick={() => setShowSidebar(false)} 
        variant="outline" 
        size="sm" 
        className="absolute top-4 right-4"
      >
        <GoSidebarCollapse/>
      </Button>
      <div className="w-full h-full flex flex-col gap-2">
        <div className='flex gap-2 w-full items-center'>
          <p>Glow Light Color</p>
          <div className='w-4 h-4 ' style={{backgroundColor: glowLightColor}}/>
        </div>
        <Input type="text" value={glowLightColor} onChange={(e) => setGlowLightColor(e.target.value)} />
        <p>Glow Light Width</p>
        <Slider defaultValue={[glowLightWidth]} max={100} step={1} onValueChange={(value) => setGlowLightWidth(value[0])} />
        <p>Real Camera</p>
        <Switch checked={realCamera} onCheckedChange={setRealCamera} />
      </div>
    </motion.div>
  )
}