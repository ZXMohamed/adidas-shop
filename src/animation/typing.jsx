import React from 'react';
import { motion, useInView } from 'framer-motion';
 
export function Typing({ text="" }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <>
      {text.split('').map((letter, inx) => (
          <motion.span
            ref={ref}
            key={inx}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.1, delay: inx * 0.1 }}
        >
          {letter}
        </motion.span>
      ))}
    </>
  );
}

export default Typing;