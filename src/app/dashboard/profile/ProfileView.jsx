"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiPhone, FiLock, FiCalendar, FiUser, FiX, FiCheckCircle } from "react-icons/fi";
import { PiGenderIntersexLight } from "react-icons/pi";
import clientFetchAPI from "@/utils/clientFetchAPI";

function AvatarDisplay({ sizeClass, iconSize, profilePicture, imgError, onError }) {
  return (
    <div className={`${sizeClass} rounded-full overflow-hidden border-4 border-white shadow-inner bg-gray-100 flex items-center justify-center`}>
      {profilePicture && !imgError ? (
        <Image
          src={profilePicture}
          alt="User Avatar"
          width={200}
          height={200}
          className="w-full h-full object-cover"
          onError={onError}
          priority
        />
      ) : (
        <div className="bg-gray-200 w-full h-full flex items-center justify-center text-gray-400">
          <FiUser size={iconSize} />
        </div>
      )}
    </div>
  );
}

export default function ProfileView({ user }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const [step, setStep] = useState(1);
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef(null);

  const handleTabToggle = (tabName) => {
    setActiveTab(activeTab === tabName ? null : tabName);
    setStep(1);
  };

  const sharedAvatarProps = { profilePicture: user?.profile_picture, imgError, onError: () => setImgError(true) };

  return (
    <div className="max-w-6xl mx-auto md:p-4 lg:p-8 dp mb-20">
      {/* Profile Image Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-950 cursor-pointer">
                <FiX size={20} />
              </button>
              <div className="mx-auto mb-5 flex justify-center">
                <AvatarDisplay sizeClass="w-44 h-44 rounded-2xl" iconSize={60} {...sharedAvatarProps} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{user?.name}</h3>
              <p className="text-sm text-gray-500 mb-6">{user?.email}</p>
              <Link
                href="/dashboard/edit-profile"
                className="w-full bg-secondary text-white py-3 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
              >
                Edit Profile
              </Link>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <h1 className="text-xl lg:text-2xl font-semibold text-gray-950 tracking-tight">Account Settings</h1>
        <Link
          href="/dashboard/edit-profile"
          className="md:font-bold inline-flex items-center justify-center bg-secondary text-white rounded-md px-6 py-2.5 text-xs uppercase tracking-widest transition-all shadow-md"
        >
          Edit Profile
        </Link>
      </div>

      <div className="space-y-6 lg:space-y-8">
        {/* Top Section */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="shrink-0 cursor-pointer transition-transform active:scale-95" onClick={() => setIsModalOpen(true)}>
            <AvatarDisplay sizeClass="w-28 h-28" iconSize={40} {...sharedAvatarProps} />
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-xl font-bold text-gray-950 tracking-tight">{user?.name}</h2>
            <p className="text-sm text-gray-600 font-medium">{user?.email}</p>
          </div>
        </section>

        {/* Details Section */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
          <h3 className="text-base font-semibold text-gray-950 mb-7 pb-3 border-b border-gray-50">Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
            <ProfileField icon={<FiUser />} label="Full Name" value={user?.name || "—"} />

            <ProfileField icon={<FiMail />} label="Email Address" value={user?.email || "—"} onAction={() => handleTabToggle("email")} isExpanded={activeTab === "email"}>
              <EmailVerificationWorkflow user={user} step={step} setStep={setStep} />
            </ProfileField>

            <ProfileField icon={<FiPhone />} label="Mobile" value={user?.phone || "—"} onAction={() => handleTabToggle("mobile")} isExpanded={activeTab === "mobile"}>
              <PhoneVerificationWorkflow user={user} step={step} setStep={setStep} />
            </ProfileField>

            <ProfileField icon={<FiLock />} label="Password" value="••••••••••••" onAction={() => handleTabToggle("password")} isExpanded={activeTab === "password"}>
              <PasswordWorkflow user={user} step={step} setStep={setStep} />
            </ProfileField>

            <ProfileField icon={<FiCalendar />} label="Birthday" value={user?.date_of_birth || "—"} />
            <ProfileField icon={<PiGenderIntersexLight size={20} />} label="Gender" value={user?.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : "—"} />
          </div>
        </section>
      </div>
    </div>
  );
}

function ProfileField({ icon, label, value, onAction, isExpanded, children }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">{label}</label>
        {onAction && (
          <button onClick={onAction} className={`text-[10px] font-extrabold uppercase tracking-widest transition-colors ${isExpanded ? "text-rose-500" : "text-gray-950 hover:text-gray-600"}`}>
            {isExpanded ? "Close" : "Change"}
          </button>
        )}
      </div>
      <div className="flex items-center gap-3.5 px-5 py-3.5 bg-gray-50/80 rounded-xl">
        <span className="text-gray-400">{icon}</span>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
      </div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EmailVerificationWorkflow({ user, step, setStep }) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendCode = async () => {
    if (!email) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/email-verify-request", "POST", { name: user?.name, email });
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to send verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/email-verify", "POST", { name: user?.name, email, code });
      setStep(3);
    } catch (err) {
      setError(err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`email-otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`email-otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="space-y-4">
      {step === 1 ? (
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Enter your new email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950 transition-all"
          />
          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
          <button
            onClick={handleSendCode}
            disabled={loading || !email}
            className="w-full bg-gray-950 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-50"
          >
            {loading ? "Sending…" : "Send Verification Code"}
          </button>
        </div>
      ) : step === 2 ? (
        <div className="space-y-4 text-center">
          <p className="text-xs text-gray-500 font-medium">Enter the 6-digit code sent to <span className="font-bold text-gray-800">{email}</span></p>
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`email-otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-9 h-11 text-center bg-white border border-gray-200 rounded-lg font-bold text-sm focus:ring-2 focus:ring-gray-950 outline-none"
              />
            ))}
          </div>
          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
          <button
            onClick={handleVerify}
            disabled={loading || otp.join("").length < 6}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-50"
          >
            {loading ? "Verifying…" : "Verify & Update"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-2 text-center animate-in zoom-in">
          <FiCheckCircle size={32} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-gray-900 uppercase">Email Updated!</p>
        </div>
      )}
    </div>
  );
}

function PhoneVerificationWorkflow({ user, step, setStep }) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendCode = async () => {
    if (!phone) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/phone-verify-request", "POST", { name: user?.name, phone_number: phone });
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to send verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/phone-verify", "POST", { name: user?.name, phone_number: phone, code });
      setStep(3);
    } catch (err) {
      setError(err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`phone-otp-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`phone-otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="space-y-4">
      {step === 1 ? (
        <div className="space-y-4">
          <input
            type="tel"
            placeholder="+880 1XXX-XXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950 transition-all"
          />
          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
          <button
            onClick={handleSendCode}
            disabled={loading || !phone}
            className="w-full bg-gray-950 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-50"
          >
            {loading ? "Sending…" : "Send Verification Code"}
          </button>
        </div>
      ) : step === 2 ? (
        <div className="space-y-4 text-center">
          <p className="text-xs text-gray-500 font-medium">Enter the 6-digit code sent to <span className="font-bold text-gray-800">{phone}</span></p>
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`phone-otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-9 h-11 text-center bg-white border border-gray-200 rounded-lg font-bold text-sm focus:ring-2 focus:ring-gray-950 outline-none"
              />
            ))}
          </div>
          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
          <button
            onClick={handleVerify}
            disabled={loading || otp.join("").length < 6}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-50"
          >
            {loading ? "Verifying…" : "Verify & Update"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-2 text-center animate-in zoom-in">
          <FiCheckCircle size={32} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-gray-900 uppercase">Mobile Updated!</p>
        </div>
      )}
    </div>
  );
}

function PasswordWorkflow({ user, step, setStep }) {
  const [form, setForm] = useState({ current_password: "", password: "", password_confirmation: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.current_password || !form.password || !form.password_confirmation) return;
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/change-password", "POST", { name: user?.name, ...form });
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {step === 1 ? (
        <div className="space-y-3">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Identity Verification</p>
          <input
            type="password"
            placeholder="Current Password"
            value={form.current_password}
            onChange={handleChange("current_password")}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          <input
            type="password"
            placeholder="New Password"
            value={form.password}
            onChange={handleChange("password")}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={form.password_confirmation}
            onChange={handleChange("password_confirmation")}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}
          <button
            onClick={handleSubmit}
            disabled={loading || !form.current_password || !form.password || !form.password_confirmation}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-50"
          >
            {loading ? "Updating…" : "Update Password"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-2 text-center animate-in zoom-in">
          <FiCheckCircle size={32} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-gray-900 uppercase tracking-tighter">Security Updated!</p>
        </div>
      )}
    </div>
  );
}
