import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, Stethoscope } from 'lucide-react';
import axiosInstanceNoToken from '../../services/axiosInstanceNoToken';

const RegisterBoxed = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        role: 'patient',
        patientType: 'ENT',
        doctorType: 'ENT',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');
    };

    const submitForm = async () => {
        if (loading) return;

        // Validations
        if (!form.firstName || !form.lastName || !form.username || !form.email || !form.password) {
            setError('Please fill in all required fields.');
            return;
        }
        if (form.password !== form.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const payload: any = {
                firstName: form.firstName,
                lastName: form.lastName,
                username: form.username,
                email: form.email,
                phone: form.phone,
                password: form.password,
                role: form.role,
            };

            if (form.role === 'patient') payload.patientType = form.patientType;
            if (form.role === 'doctor') payload.doctorType = form.doctorType;

            await axiosInstanceNoToken.post('/auth/register', payload);

            setSuccess('Account created successfully! Redirecting to login...');
            setTimeout(() => navigate('/auth/login'), 2000);
        } catch (err: any) {
            const message = err?.response?.data?.message || err?.message || 'Registration failed. Please try again.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-4/5 flex-col items-center justify-center relative p-8 bg-white">
                <div className="relative z-10 flex flex-col items-center justify-center text-center">
                    <div className="mb-12 bg-white rounded-3xl p-8 shadow-2xl">
                        <img src="/assets/images/logo-p2w.png" alt="Path2Wellness Logo" className="w-80 h-auto object-contain" />
                    </div>
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-4">Path2Wellness</h1>
                    <p className="text-xl text-gray-600 max-w-lg leading-relaxed">Pregnancy Care & ENT Management System connecting patients, doctors, and administrators seamlessly.</p>
                    <div className="absolute top-20 left-20 w-32 h-32 bg-indigo-100 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-100 rounded-full blur-3xl"></div>
                </div>
            </div>

            {/* Right Side - Register Form */}
            <div className="w-full lg:w-2/5 flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-700 p-8 overflow-y-auto">
                <div className="w-full max-w-md py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
                        <p className="text-blue-100">Join Path2Wellness today</p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="mb-5 p-4 bg-red-500/20 border border-red-300 rounded-xl">
                            <p className="text-red-100 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Success */}
                    {success && (
                        <div className="mb-5 p-4 bg-green-500/20 border border-green-300 rounded-xl">
                            <p className="text-green-100 text-sm">{success}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Role Selection */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Register As</label>
                            <div className="relative">
                                <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <select
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white focus:ring-2 focus:ring-white/50 focus:border-white/50 transition-all duration-200 outline-none appearance-none"
                                >
                                    <option value="patient" className="text-gray-800 bg-white">Patient</option>
                                    <option value="doctor" className="text-gray-800 bg-white">Doctor</option>
                                </select>
                            </div>
                        </div>

                        {/* Patient Type / Doctor Type */}
                        {form.role === 'patient' && (
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">Patient Type</label>
                                <select
                                    name="patientType"
                                    value={form.patientType}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white focus:ring-2 focus:ring-white/50 outline-none appearance-none"
                                >
                                    <option value="ENT" className="text-gray-800 bg-white">ENT</option>
                                    <option value="Obstetrics" className="text-gray-800 bg-white">Obstetrics / Pregnancy</option>
                                    <option value="General" className="text-gray-800 bg-white">General</option>
                                </select>
                            </div>
                        )}
                        {form.role === 'doctor' && (
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">Specialization</label>
                                <select
                                    name="doctorType"
                                    value={form.doctorType}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white focus:ring-2 focus:ring-white/50 outline-none appearance-none"
                                >
                                    <option value="ENT" className="text-gray-800 bg-white">ENT Specialist</option>
                                    <option value="Obstetrics" className="text-gray-800 bg-white">Obstetrician</option>
                                    <option value="General" className="text-gray-800 bg-white">General</option>
                                </select>
                            </div>
                        )}

                        {/* First & Last Name */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">First Name <span className="text-red-300">*</span></label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        id="firstName"
                                        name="firstName"
                                        type="text"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        placeholder="First name"
                                        className="w-full pl-10 pr-3 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-white mb-2">Last Name <span className="text-red-300">*</span></label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    placeholder="Last name"
                                    className="w-full px-3 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                />
                            </div>
                        </div>

                        {/* Username */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Username <span className="text-red-300">*</span></label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={form.username}
                                    onChange={handleChange}
                                    placeholder="Choose a username"
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Email Address <span className="text-red-300">*</span></label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                />
                            </div>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="Phone number (optional)"
                                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Password <span className="text-red-300">*</span></label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Min. 6 characters"
                                    className="w-full pl-11 pr-11 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white">
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-semibold text-white mb-2">Confirm Password <span className="text-red-300">*</span></label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Re-enter your password"
                                    className="w-full pl-11 pr-11 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:ring-2 focus:ring-white/50 outline-none"
                                />
                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white">
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            id="register-submit"
                            onClick={submitForm}
                            disabled={loading}
                            className="w-full bg-white hover:bg-gray-50 disabled:bg-gray-300 disabled:cursor-not-allowed text-indigo-600 font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl mt-2"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </div>

                    {/* Login Link */}
                    <div className="mt-6 text-center">
                        <p className="text-blue-100">
                            Already have an account?{' '}
                            <Link to="/auth/login" className="font-semibold text-white hover:text-blue-200 transition-colors duration-200 underline">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterBoxed;
