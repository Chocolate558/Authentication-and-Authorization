'use client';

import { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { register, login } from '@/app/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Particle {
  id: number
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
}

interface SocialButtonProps {
  icon: React.ReactNode
}

interface authForm {
  isLoginBool: boolean
}

export default function AuthForm({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = use(params);
  const isValidMode = mode == 'login' || mode == 'signup';

  if (!isValidMode) {
    return (
      <div>Man What the fuck</div>
    );
  }

  const [isLogin, setIsLogin] = useState<boolean>(mode == 'login');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  //const [particles, setParticles] = useState<Particle[]>([])
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<String>("");
  const router = useRouter();

  // Generate floating particles
  //useEffect(() => {
  //  const newParticles: Particle[] = Array.from({ length: 15 }, (_, i) => ({
  //    id: i,
  //    x: Math.random() * 100,
  //    y: Math.random() * 100,
  //    size: Math.random() * 5 + 3,
  //    speedX: (Math.random() - 0.5) * 0.2,
  //    speedY: (Math.random() - 0.5) * 0.2,
  //  }))
  //  setParticles(newParticles)
//
  //  const interval = setInterval(() => {
  //    setParticles(prev => prev.map(p => ({
  //      ...p,
  //      x: (p.x + p.speedX + 100) % 100,
  //      y: (p.y + p.speedY + 100) % 100,
  //    })))
  //  }, 50)
//
  //  return () => clearInterval(interval)
  //}, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!isLogin && password.length < 8) {
      setError("Password should have length of 8.");
      setLoading(false);
      return;
    }

    try {

      const userData = {
        email,
        password,
        ...(!isLogin && { name }) // Only include name for registration
      };

      const response = isLogin
        ? await login(userData)
        : await register(userData);

      if (response && response.successful) {
        router.push("/comfirmation");
        //router.push(`/dashboard/${response.uuid}`); // error??
      } else if (response) {
        console.log(response.error);
        setError(response.error);
      } else {
        console.log(response.error);
        setError('Unexpected error occurred.');
      }

    } catch (err) {
      console.error('Auth error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen min-h-screen flex items-center justify-center relative">
      {/* Floating particles background
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white bg-opacity-10"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            x: [0, p.speedX * 100],
            y: [0, p.speedY * 100],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      ))}
      */}

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-screen mx-4 flex items-center justify-center relative"
      >
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-black border-opacity-20 w-110">
          {/* Form header with toggle */}
          <div className="flex relative h-16">
            <div
              className={`absolute top-0 h-full w-1/2 bg-white bg-opacity-20 transition-all duration-500 ease-in-out ${isLogin ? 'left-0' : 'left-1/2'}`}
            />
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 flex items-center justify-center font-medium text-lg transition-colors duration-300 ${isLogin ? 'text-black' : 'text-black text-opacity-70'}`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 flex items-center justify-center font-medium text-lg transition-colors duration-300 ${!isLogin ? 'text-black' : 'text-black text-opacity-70'}`}
            >
              Sign Up
            </button>
          </div>

          {/* Form content */}
          <div className="p-8 pt-2">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-black mb-2">
                {isLogin ? 'Welcome Back!' : 'Create Account'}
              </h2>
              <p className="text-black text-opacity-80">
                {isLogin ? 'Login to access your account' : 'Join us today!'}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-4"
                  >
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 pl-12 bg-white bg-opacity-10 border border-black border-opacity-20 rounded-lg text-black placeholder-black placeholder-opacity-50 focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-30 transition-all"
                        placeholder="Full Name"
                        required={!isLogin}
                      />
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <UserIcon className="text-black text-opacity-70" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mb-4">
                <div className='relative'>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-4 py-3 pl-12 bg-white bg-opacity-10 border rounded-lg text-black placeholder-black placeholder-opacity-50 focus:outline-none focus:ring-1 transition-all ${
                      error === 'Email already registered' || error === "Email not registered."
                        ? 'border-red-500 focus:ring-red-500 animate-shake border-opacity-70 border-2' 
                        : 'border-black border-opacity-20 focus:ring-black focus:ring-opacity-30'
                    }`}
                    placeholder="Email Address"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <MailIcon className={`${
                      error === 'Email already registered' ? 'text-red-500' : 'text-black text-opacity-70'
                    }`} />
                  </div>
                </div>

                {error === 'Email already registered' || error === "Email not registered." && (
                  <div className="mb-2 ml-2 flex items-center text-red-500 animate-fadeIn">
                    <span className="text-sm">{error}</span>
                  </div>
                )}
                
                
              </div>

              <div className="mb-6">
                <div className='relative mb-1'>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`
                      w-full px-4 py-3 pl-12 pr-10 bg-white bg-opacity-10 border border-black border-opacity-20 rounded-lg text-black placeholder-black placeholder-opacity-50 focus:outline-none focus:ring-1 focus:ring-black focus:ring-opacity-30 transition-all
                      ${error === 'Wrong Password' || error == "Password should have length of 8."
                          ? 'border-red-500 focus:ring-red-500 animate-shake border-opacity-70 border-2' 
                          : 'border-black border-opacity-20 focus:ring-black focus:ring-opacity-30'}
                    `}
                    placeholder="Password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <LockIcon className="text-black text-opacity-70" />
                  </div>

                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center pr-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeIcon className="h-5 w-5 text-black text-opacity-70 hover:text-opacity-100 transition-colors" />
                    ) : (
                      <EyeOffIcon className="h-5 w-5 text-black text-opacity-70 hover:text-opacity-100 transition-colors" />
                    )}
                  </button>
                </div>

                {error === 'Wrong Password' || error === "Password should have length of 8." && (
                  <div className="mb-2 ml-2 flex items-center text-red-500 animate-fadeIn">
                    <span className="text-sm">{error}</span>
                  </div>
                )}

              </div>

              {isLogin && (
                <div className="flex items-center justify-between mb-6">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="form-checkbox h-4 w-4 text-indigo-600 bg-white bg-opacity-10 border border-black border-opacity-20 rounded focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-black text-opacity-80 text-sm">
                      Remember me
                    </span>
                  </label>

                  <Link 
                    href="/auth/forgotPass"
                    className={`text-sm transition-colors ${
                      error === 'Wrong Password' 
                        ? 'text-red-700 animate-pulse glow-red underline' 
                        : 'text-black text-opacity-80 hover:text-opacity-100'
                    }`}
                  >
                    Forgot password?
                  </Link>

                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-black font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.01] transition-all duration-300 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <SpinnerIcon className="animate-spin mr-2" />
                    {isLogin ? 'Logging in...' : 'Creating account...'}
                  </>
                ) : (
                  isLogin ? 'Login' : 'Sign Up'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-black text-opacity-80">
                {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setEmail('');
                    setPassword('');
                    setName('');
                  }}
                  className="text-black font-medium hover:underline focus:outline-none"
                >
                  {isLogin ? 'Sign up' : 'Login'}
                </button>
              </p>
            </div>

            {!isLogin && (
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-black border-opacity-20 mb-10"/>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-2 bg-transparent text-[16px] text-black text-opacity-80">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <SocialButton icon={<GoogleIcon />} />
                  <SocialButton icon={<FacebookIcon />} />
                  <SocialButton icon={<TwitterIcon />} />
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// Component for social login buttons
const SocialButton: React.FC<SocialButtonProps> = ({ icon }) => {
  return (
    <button 
      type="button"
      className="w-full flex items-center justify-center py-2 px-4 bg-white bg-opacity-10 rounded-lg hover:bg-opacity-20 transition-colors"
    >
      {icon}
    </button>
  )
}

// Icon components with TypeScript props
interface IconProps {
  className?: string
}

const MailIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-5 w-5 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  )
}

const LockIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-5 w-5 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  )
}

const UserIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-5 w-5 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  )
}

const SpinnerIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg
      className={`h-5 w-5 animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  )
}

const GoogleIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg className={`h-8 w-8 text-black ${className}`} viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  )
}

const FacebookIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg className={`h-8 w-8 text-black ${className}`} fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  )
}

const TwitterIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg className={`h-8 w-8 text-black ${className}`} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
    </svg>
  )
}

const EyeIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-5 w-5 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  )
}

const EyeOffIcon: React.FC<IconProps> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-5 w-5 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
      />
    </svg>
  )
}