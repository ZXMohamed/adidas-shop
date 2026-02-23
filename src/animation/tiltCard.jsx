import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const TiltCard = ({ children }) => {
    const x = useMotionValue(200);
    const y = useMotionValue(200);

    const rotateX = useTransform(y, [0, 400], [15, -15]);
    const rotateY = useTransform(x, [0, 400], [-15, 15]);

    const springConfig = { damping: 20, stiffness: 150 };
    const smoothX = useSpring(rotateX, springConfig);
    const smoothY = useSpring(rotateY, springConfig);

    const handleMouseMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
    }

    const handleMouseLeave = () => {
        x.set(200);
        y.set(200);
    }

    return (
        <div style={ { perspective: 1000 } }>
            <motion.div
                onMouseMove={ handleMouseMove }
                onMouseLeave={ handleMouseLeave }
                style={ { rotateX: smoothX, rotateY: smoothY } }
                className="card-element"
            >
                { children }
            </motion.div>
        </div>
    )
}

export default TiltCard;
