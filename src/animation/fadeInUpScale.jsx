import { motion } from "framer-motion";

const FadeInUpScale = ({children}) => {
  return (
    <motion.div
      
      initial={{ opacity: 0, y: 20, scale: 0.8 }} 

      whileInView={{ opacity: 1, y: 0, scale: 1 }}
     viewport={{ once: true }}
      transition={{ 
        duration: 0.5, 
        ease: "easeOut" 
      }}
    >
      {children} 
    </motion.div>
  );
};

export default FadeInUpScale;