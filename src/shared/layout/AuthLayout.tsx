import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Top Right Blob */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-green-200/40 dark:bg-green-900/20 blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob" />
        {/* Bottom Left Blob */}
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-teal-200/40 dark:bg-teal-900/20 blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob animation-delay-2000" />
        {/* Middle Blob */}
        <div className="absolute top-[40%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-emerald-100/40 dark:bg-emerald-800/20 blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob animation-delay-4000" />
      </div>

      <Header />

      <main className="flex-1 flex flex-col justify-center items-center px-4 relative z-10 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          <div className="bg-white/80 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-8 md:p-10 overflow-hidden relative">
            {/* Glossy sheen effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50" />
            
            <div className="text-center mb-8">
              {title && (
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-400 dark:to-teal-400 mb-2">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {subtitle}
                </p>
              )}
            </div>

            {children}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AuthLayout;
