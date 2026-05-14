import { useRef } from "react";
import {motion,useMotionValue,useSpring} from "framer-motion";

function MouseFollower({ children }) {
  const parentRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX1 = useSpring(x, { stiffness: 10, damping: 20 });
  const smoothY1 = useSpring(y, { stiffness: 10, damping: 20 });
  
  const smoothX2 = useSpring(x, { stiffness: 350, damping: 100 });
  const smoothY2 = useSpring(y, { stiffness: 350, damping: 100 });

  const handleMouseMove = (e) => {
    const rect = parentRef.current?.getBoundingClientRect();
    if (!rect) return;

    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    x.set(relativeX);
    y.set(relativeY);
  };

  return (
    <div ref={parentRef} onMouseMove={handleMouseMove} className="relative overflow-hidden">
      <motion.div className="w-50 h-50 absolute top-0 left-0 z-0 rounded-full bg-violet shadow-[0px_0px_200px_300px_var(--color-violet)] pointer-events-none" style={{translateX: smoothX1,translateY: smoothY1}}/>
      <motion.div className="w-50 h-50 absolute top-0 left-0 z-0 rounded-full bg-orange shadow-[0px_0px_200px_300px_var(--color-orange)] pointer-events-none" style={{translateX: smoothX2,translateY: smoothY2}}/>
      {children}
    </div>
  );
}

export default MouseFollower;