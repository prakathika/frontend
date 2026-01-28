import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleAuth = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const endpoint = isLogin ? '/api/login' : '/api/signup';

        try {
            const res = await axios.post(`http://localhost:5000${endpoint}`, { username, password });
            if (res.data.success) {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('username', username); // Store the username
                router.push('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        setIsLoading(true);
        setTimeout(() => {
            localStorage.setItem('token', 'mock-google-token');
            router.push('/');
        }, 1000);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F3F5F7',
            fontFamily: "'Outfit', sans-serif"
        }}>
            <div style={{ width: '100%', maxWidth: '440px', padding: '40px', background: 'white', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{ marginBottom: '20px' }}>
                        <img
                            src="/logo.jpg"
                            alt="Logo"
                            style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '15px',
                                objectFit: 'cover',
                                boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                            }}
                        />
                    </div>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '8px', color: '#1A1D21' }}>
                        {isLogin ? 'Welcome back!' : 'Join Xarlex'}
                    </h1>
                    <p style={{ color: '#6B7280', fontSize: '1rem' }}>
                        {isLogin ? 'Start managing your finance faster' : 'Create your free account today'}
                    </p>
                </div>

                <form onSubmit={handleAuth}>
                    <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1A1D21', marginBottom: '8px', display: 'block' }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>✉</span>
                            <input
                                className="input-field"
                                style={{ margin: 0, border: '1px solid #E5E7EB', background: 'white', paddingLeft: '45px' }}
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="you@email.com"
                                type="email"
                                required
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                        <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1A1D21', marginBottom: '8px', display: 'block' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔒</span>
                            <input
                                type="password"
                                className="input-field"
                                style={{ margin: 0, border: '1px solid #E5E7EB', background: 'white', paddingLeft: '45px' }}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    {isLogin && (
                        <div style={{ textAlign: 'right', marginBottom: '24px' }}>
                            <a href="#" style={{ color: '#6B7280', fontSize: '0.85rem', textDecoration: 'none' }}>Forgot password?</a>
                        </div>
                    )}

                    {error && (
                        <div style={{ color: '#EF4444', fontSize: '0.85rem', textAlign: 'center', marginBottom: '16px', padding: '12px', background: '#FEE2E2', borderRadius: '12px' }}>
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', background: '#1A1D21', color: 'var(--primary)' }}>
                        {isLoading ? 'Processing...' : (isLogin ? 'Login to Portal' : 'Start Free Account')}
                    </button>
                </form>

                <div style={{ display: 'flex', alignItems: 'center', margin: '30px 0', color: '#9CA3AF', fontSize: '0.8rem' }}>
                    <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }}></div>
                    <span style={{ margin: '0 15px', textTransform: 'uppercase', letterSpacing: '1px' }}>or</span>
                    <div style={{ flex: 1, height: '1px', background: '#E5E7EB' }}></div>
                </div>

                <button onClick={handleGoogleLogin} className="btn-secondary" style={{
                    width: '100%',
                    padding: '12px',
                    background: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: '14px',
                    fontSize: '0.95rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    cursor: 'pointer',
                    fontWeight: '600'
                }}>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width="18" alt="" />
                    Continue with Google
                </button>

                <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.95rem', color: '#6B7280' }}>
                    {isLogin ? "New to Xarlex?" : "Already have an account?"} {' '}
                    <span
                        onClick={() => setIsLogin(!isLogin)}
                        style={{ color: '#1A1D21', fontWeight: '800', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </span>
                </div>
            </div>
        </div>
    );
}
