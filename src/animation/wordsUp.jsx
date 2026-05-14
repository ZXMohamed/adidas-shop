import React from 'react';
import { motion, useInView } from 'framer-motion';

export function WordsPullUp({ text }) {
  const words = text.split(' ');

  const pullUpVariant = {
    initial: { y: 20, opacity: 0 },
    animate: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
      },
    }),
  };

  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <>
      {words.map((word, i) => (
        <motion.span
          ref={ref}
          key={i}
          variants={pullUpVariant}
          initial="initial"
          animate={isInView ? 'animate' : ''}
          custom={i}
        >
          { word }&nbsp;
        </motion.span>
      ))}
    </>
  );
}

export default WordsPullUp;
