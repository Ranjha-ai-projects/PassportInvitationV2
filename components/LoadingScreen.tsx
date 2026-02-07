
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] bg-[#050b14] flex flex-col items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, rotate: 0 }}
                        animate={{ scale: 1, opacity: 1, rotate: 360 }}
                        transition={{
                            duration: 2,
                            ease: "easeOut",
                            rotate: { duration: 10, repeat: Infinity, ease: "linear" }
                        }}
                        className="w-32 h-32 sm:w-40 sm:h-40 border border-amber-500/10 rounded-full flex items-center justify-center relative"
                    >
                        <div className="absolute inset-0 border-t border-amber-500/40 rounded-full" />
                        <div className="w-16 h-16 sm:w-20 sm:h-20 border border-amber-600/20 rounded-full flex items-center justify-center">
                            <span className="text-amber-500 font-['Cinzel'] text-xl sm:text-2xl font-bold tracking-tighter">RP</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-center mt-8 space-y-4"
                    >
                        <h2 className="text-amber-500 font-['Cinzel'] text-xs sm:text-sm tracking-[0.4em] uppercase">
                            Preparing Your Passport
                        </h2>
                        <div className="flex justify-center gap-1">
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{ opacity: [0.2, 1, 0.2] }}
                                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                                    className="w-1 h-1 bg-amber-500 rounded-full"
                                />
                            ))}
                        </div>
                    </motion.div>

                    <footer className="absolute bottom-8 left-0 w-full text-center">
                        <p className="text-white/20 font-['Courier_Prime'] text-[9px] uppercase tracking-widest">
                            Union Passport Authority
                        </p>
                    </footer>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
