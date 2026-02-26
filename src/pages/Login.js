import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { loginUser } from '../api/api';
import { loginSuccess } from '../store/authSlice';

const Login = () => {
    const [username, setUsername] = useState('mor_2314'); 
    const [password, setPassword] = useState('83r5^_');   
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const history = useHistory();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await loginUser({ username, password });
            dispatch(loginSuccess({
                user: { username, email: 'user@example.com' },
                token: response.data.token
            }));
            history.push('/');
        } catch (err) {
            setError('Invalid username or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[70vh] px-4">
            <div className="bg-white p-8 rounded-2xl shadow-2xl border w-full max-w-sm">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold text-blue-600">Bosta Shop</h1>
                    <p className="text-gray-500 mt-2">Sign in to manage your account</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm border border-red-100 italic">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                            placeholder="e.g. johndoe"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all shadow-lg ${loading ? 'bg-blue-300 scale-[0.98]' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'}`}
                    >
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-8 text-center text-xs text-gray-400">
                    <p>Demo credentials provided by default</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
