import { useState } from 'react';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login({ onLogin, authError }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex bg-bg items-center justify-center relative overflow-hidden min-h-screen">
      <div className="w-full max-w-[420px] relative z-10 p-8 animate-fadeUp">
        <div className="font-display text-4xl font-extrabold text-center mb-1">
          <img src="../assets/Excel.jpeg" alt="logo" />
        </div>
        <div className="font-display text-4xl font-extrabold text-center mb-1">
          Mind<span className="text-gold">Pulse</span>
        </div>
        <div className="text-center text-xs text-text2 tracking-widest uppercase mb-10">
          Faculty Stress Assessment Portal
        </div>

        <div className="bg-bg2 border border-white/10 rounded-[28px] p-8">
          <div className="font-display text-xl font-bold mb-1 animate-fadeUp" style={{ animationDelay: '0.08s' }}>Welcome back 👋</div>
          <div className="text-[12.5px] text-text2 mb-6 leading-relaxed animate-fadeUp" style={{ animationDelay: '0.16s' }}>
            Sign in to access your assessment dashboard.
          </div>

          {authError && (
            <div className="bg-[#e8624a1f] border border-[#e8624a4d] rounded-xl p-3 text-[12.5px] text-[#e87a6a] mb-4">
              Incorrect username or password. Please try again.
            </div>
          )}

          <div className="form-group animate-fadeUp" style={{ animationDelay: '0.16s' }}>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="form-group animate-fadeUp relative" style={{ animationDelay: '0.24s' }}>
            <label>Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onLogin(username, password)}
                className="pr-11"
              />
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text3 hover:text-text2 bg-transparent border-none cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            className="btn btn-gold w-full text-[15px] p-3.5 mt-2 animate-fadeUp"
            style={{ animationDelay: '0.32s' }}
            onClick={() => onLogin(username, password)}
          >
            Sign In <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
