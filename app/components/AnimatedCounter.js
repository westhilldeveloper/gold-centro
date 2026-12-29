import { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const AnimatedCounter = ({ value, className = '' }) => {
  const [isPop, setIsPop] = useState(false);

  // Create a spring that starts at 0
  const spring = useSpring(0, { damping: 15, stiffness: 100 });
  // Round the animated value
  const rounded = useTransform(spring, (latest) => Math.round(latest));

  // Reset and animate when `value` changes.
  // No setState here — only external spring mutations and a deferred set.
  useEffect(() => {
    spring.jump(0);
    const timer = setTimeout(() => {
      spring.set(value);
    }, 50);
    return () => clearTimeout(timer);
  }, [value, spring]);

  // Trigger pop effect when count reaches target.
  // setState happens inside the subscription callback, which is allowed.
  // We use a ref for the pop timeout so it can be cleared on unmount.
  const popTimerRef = useRef(null);

  useEffect(() => {
    const unsubscribe = spring.onChange((latest) => {
      if (latest === value && value !== 0) {
        setIsPop(true);
        if (popTimerRef.current) clearTimeout(popTimerRef.current);
        popTimerRef.current = setTimeout(() => {
          setIsPop(false);
          popTimerRef.current = null;
        }, 1000);
      }
    });
    return () => {
      unsubscribe();
      if (popTimerRef.current) {
        clearTimeout(popTimerRef.current);
        popTimerRef.current = null;
      }
    };
  }, [spring, value]);

  return (
    <motion.span
      className={className}
      animate={
        isPop
          ? { scale: 1.2, color: '#b45309' }
          : { scale: 1, color: 'inherit' }
      }
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    >
      {rounded}
    </motion.span>
  );
};

export default AnimatedCounter;