import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import './AuthPage.css';
import TravelLogo from '../components/TravelLogo';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get('fullName') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const currentName = localStorage.getItem('dora_user');

    if (!isLogin && fullName) {
      localStorage.setItem('dora_user', fullName);
    } else if (!currentName) {
      localStorage.setItem('dora_user', email ? email.split('@')[0] : 'Guest User');
    }

    navigate('/tours');
  };

  return (
    <div className="auth-container">
      <div className="dynamic-bg"></div>
      <div className="shapes-container">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="auth-card-wrapper">
        <motion.div 
          className="auth-card glass-effect"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="auth-brand">
            <TravelLogo size="lg" />
          </div>

          <div className="auth-header">
            <h2>{isLogin ? 'Welcome to DoraTravel' : 'Join DoraTravel'}</h2>
            <p>Explore the world with our premium tours</p>
          </div>

          <div className="auth-tabs">
            <button 
              className={`tab ${isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(true)}
            >
              Sign In
            </button>
            <button 
              className={`tab ${!isLogin ? 'active' : ''}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <AnimatePresence mode='wait'>
              {!isLogin && (
                <motion.div 
                  key="name-input"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="input-group"
                >
                  <label>Full Name</label>
                  <div className="input-wrapper">
                    <User className="input-icon" size={18} />
                    <input name="fullName" type="text" placeholder="John Doe" required={!isLogin} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="input-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input name="email" type="email" placeholder="hello@example.com" required />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input name="password" type="password" placeholder="••••••••" required />
              </div>
            </div>

            {isLogin && <a href="#" className="forgot-password">Forgot password?</a>}

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="submit-btn" 
              type="submit"
            >
              {isLogin ? 'Sign In' : 'Sign Up'}
              <ArrowRight size={18} />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}