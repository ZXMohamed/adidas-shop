import { motion } from "framer-motion";

const UpScale = ({ children, duration }) => {
  return (
    <motion.div
      
      initial={ { opacity: 0, scale: 0.1 } }

      whileInView={ { opacity: 1, scale: 1 } }
      viewport={ { once: true } }
      transition={ {
        duration: duration ?? 0.8,
        ease: "easeOut"
      }}
    >
      {children} 
    </motion.div>
  );
};

export default UpScale;