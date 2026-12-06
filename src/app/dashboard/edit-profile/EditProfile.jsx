"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCamera,
  FiMail,
  FiPhone,
  FiLock,
  FiCalendar,
  FiUser,
  FiCheckCircle,
  FiChevronLeft,
  FiSave,
} from "react-icons/fi";
import { PiGenderIntersexLight } from "react-icons/pi";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { useRouter } from "next/navigation";

const FieldError = ({ errors, field }) => {
  if (!errors?.[field]) return null;
  const msg = Array.isArray(errors[field]) ? errors[field][0] : errors[field];
  return <p className="text-xs text-red-500 font-medium mt-1 ml-1">{msg}</p>;
};

export default function EditProfile({ user }) {
  const [activeTab, setActiveTab] = useState(null);
  const [step, setStep] = useState(1);
  const [imgError, setImgError] = useState(false);
  const [previewImage, setPreviewImage] = useState(
    user?.profile_picture || "/profile-image.jpg",
  );
  const [dropdownPosition, setDropdownPosition] = useState("bottom");
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [profileImage, setProfileImage] = useState(null);
  const [userData, setUserData] = useState(user);
  const router = useRouter();

  const fileInputRef = useRef(null);
  const genderRef = useRef(null);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    birthday: user?.date_of_birth || "",
    gender: user?.gender || "male",
  });

  useEffect(() => {
    if (activeTab === "gender" && genderRef.current) {
      const rect = genderRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropdownPosition(spaceBelow < 200 ? "top" : "bottom");
    }
  }, [activeTab]);

  const handleTabToggle = (tabName) => {
    setActiveTab(activeTab === tabName ? null : tabName);
    setStep(1);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setPreviewImage(URL.createObjectURL(file));
      setProfileImage(file);
      setImgError(false);
      setFieldErrors({ ...fieldErrors, profile_picture: null });
    }
  };

  const handleSaveChanges = async () => {
    setSaveLoading(true);
    setSaveSuccess(false);
    setFieldErrors({});

    try {
      if (profileImage) {
        const form = new FormData();
        form.append("name", formData.name);
        form.append("date_of_birth", formData.birthday);
        form.append("gender", formData.gender);
        form.append("profile_picture", profileImage);
        const response = await clientFetchAPI(
          "/customer/profile",
          "POST",
          form,
        );
        const updatedData = response?.data || response || {};
        const updatedProfilePicture =
          updatedData?.profile_picture || previewImage;
        window.dispatchEvent(
          new CustomEvent("userProfileUpdated", {
            detail: {
              name: updatedData?.name || formData.name,
              profile_picture: updatedProfilePicture,
            },
          }),
        );
        router.push("/dashboard/profile");
      } else {
        const response = await clientFetchAPI("/customer/profile", "POST", {
          name: formData.name,
          date_of_birth: formData.birthday,
          gender: formData.gender,
        });
        const updatedData = response?.data || response || {};
        window.dispatchEvent(
          new CustomEvent("userProfileUpdated", {
            detail: {
              name: updatedData?.name || formData.name,
            },
          }),
        );
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      if (err?.errors && Object.keys(err.errors).length > 0) {
        setFieldErrors(err.errors);
      } else {
        setFieldErrors({ general: err?.message || "Failed to save changes" });
      }
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto md:p-4 lg:p-8 dp mb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <Link
          href="/dashboard/profile"
          className="flex items-center gap-1 lg:gap-4 p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
        >
          <FiChevronLeft size={22} />
          <h1 className="text-xl lg:text-2xl font-semibold text-gray-950 tracking-tight">
            Edit Profile
          </h1>
        </Link>

        {/* Save button */}
        <div className="flex flex-col items-end gap-1">
          {saveSuccess && (
            <p className="text-xs text-emerald-600 font-medium">
              Saved successfully!
            </p>
          )}
          <button
            onClick={handleSaveChanges}
            disabled={saveLoading}
            className="inline-flex items-center gap-2 bg-secondary text-white rounded-md px-6 py-2.5 text-xs md:font-bold uppercase tracking-widest transition-all shadow-md active:scale-95 disabled:opacity-60"
          >
            {saveLoading ? (
              "Saving..."
            ) : saveSuccess ? (
              <>
                <FiCheckCircle size={16} /> Saved!
              </>
            ) : (
              <>
                <FiSave size={16} /> Save Changes
              </>
            )}
          </button>

          <FieldError errors={fieldErrors} field="general" />
        </div>
      </div>

      <div className="space-y-6 lg:space-y-8">
        {/* Avatar Section */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col sm:flex-row items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <div
              className="relative group shrink-0 cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-md bg-gray-50 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src={previewImage}
                    alt=""
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="bg-gray-200 w-full h-full flex items-center justify-center text-gray-400">
                    <FiUser size={40} />
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FiCamera size={26} className="text-white mb-1" />
                <span className="text-[9px] font-bold text-white uppercase tracking-wider">
                  Change
                </span>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>
            <FieldError errors={fieldErrors} field="profile_picture" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-xl font-bold text-gray-950 tracking-tight">
              Profile Photo
            </h2>
            <p className="text-sm text-gray-500 font-medium max-w-xs">
              Upload any photo. We&#39;ll automatically center-crop it to a
              perfect square.
            </p>
          </div>
        </section>

        {/* General Info Section */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8">
          <h3 className="text-base font-semibold text-gray-950 mb-7 pb-3 border-b border-gray-50">
            General Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                Full Name
              </label>
              <div
                className={`flex items-center gap-3.5 px-5 py-3 bg-gray-50/80 rounded-xl border focus-within:bg-white transition-all
                                ${fieldErrors.name ? "border-red-300 bg-white" : "border-transparent focus-within:border-gray-200"}`}
              >
                <FiUser size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    setFieldErrors({ ...fieldErrors, name: null });
                  }}
                  className="bg-transparent w-full text-sm font-semibold text-gray-900 outline-none"
                />
              </div>
              <FieldError errors={fieldErrors} field="name" />
            </div>

            {/* Email */}
            <SecurityField
              label="Email Address"
              value={user?.email || ""}
              icon={<FiMail size={18} />}
              isExpanded={activeTab === "email"}
              onToggle={() => handleTabToggle("email")}
            >
              <VerificationWorkflow
                placeholder="mail@example.com"
                type="email"
                step={step}
                setStep={setStep}
              />
            </SecurityField>

            {/* Mobile */}
            <SecurityField
              label="Mobile"
              value={userData?.phone || ""}
              icon={<FiPhone size={18} />}
              isExpanded={activeTab === "mobile"}
              onToggle={() => handleTabToggle("mobile")}
            >
              <VerificationWorkflow
                placeholder="+880 1XXX XXXXXX"
                type="tel"
                step={step}
                setStep={setStep}
                onPhoneUpdate={(newPhone) => {
                  setUserData({ ...userData, phone: newPhone });
                  setActiveTab(null);
                  setStep(1);
                }}
              />
            </SecurityField>

            {/* Password */}
            <SecurityField
              label="Password"
              value="••••••••••••"
              icon={<FiLock size={18} />}
              isExpanded={activeTab === "password"}
              onToggle={() => handleTabToggle("password")}
            >
              <PasswordWorkflow step={step} setStep={setStep} />
            </SecurityField>

            {/* Birthday */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                Birthday
              </label>
              <div
                className={`flex items-center gap-3.5 px-5 py-3 bg-gray-50/80 rounded-xl border focus-within:bg-white transition-all
                                ${fieldErrors.date_of_birth ? "border-red-300 bg-white" : "border-transparent focus-within:border-gray-200"}`}
              >
                <FiCalendar size={18} className="text-gray-400" />
                <input
                  type="date"
                  value={formData.birthday}
                  onChange={(e) => {
                    setFormData({ ...formData, birthday: e.target.value });
                    setFieldErrors({ ...fieldErrors, date_of_birth: null });
                  }}
                  className="bg-transparent w-full text-sm font-semibold text-gray-900 outline-none"
                />
              </div>
              {/* date_of_birth error → input এর নিচে */}
              <FieldError errors={fieldErrors} field="date_of_birth" />
            </div>

            {/* Gender */}
            <div className="flex flex-col gap-2 relative" ref={genderRef}>
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400 ml-1">
                Gender
              </label>
              <button
                type="button"
                onClick={() => handleTabToggle("gender")}
                className={`flex items-center justify-between px-5 py-3 bg-gray-50/80 rounded-xl border hover:bg-white transition-all group
                                    ${fieldErrors.gender ? "border-red-300 bg-white" : "border-transparent hover:border-gray-200"}`}
              >
                <div className="flex items-center gap-3.5">
                  <PiGenderIntersexLight
                    size={20}
                    className="text-gray-400 group-hover:text-gray-950 transition-colors"
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    {formData.gender}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: activeTab === "gender" ? 180 : 0 }}
                  className="text-gray-400"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 4.5L6 8L9.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </button>
              {/* gender error → dropdown এর নিচে */}
              <FieldError errors={fieldErrors} field="gender" />

              <AnimatePresence>
                {activeTab === "gender" && (
                  <>
                    <div
                      className="fixed inset-0 z-20"
                      onClick={() => setActiveTab(null)}
                    />
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: dropdownPosition === "bottom" ? -10 : 10,
                        scale: 0.95,
                      }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{
                        opacity: 0,
                        y: dropdownPosition === "bottom" ? -10 : 10,
                        scale: 0.95,
                      }}
                      className={`absolute left-0 w-full bg-white border border-gray-100 rounded-2xl shadow-xl p-2 z-30 
                                                ${dropdownPosition === "bottom" ? "top-full mt-2" : "bottom-full mb-2"}`}
                    >
                      {["male", "female", "other"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, gender: option });
                            setFieldErrors({ ...fieldErrors, gender: null });
                            setActiveTab(null);
                          }}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all
                                                        ${formData.gender === option ? "bg-gray-950 text-white shadow-md" : "text-gray-600 hover:bg-gray-50 hover:text-gray-950"}`}
                        >
                          {option}
                          {formData.gender === option && (
                            <FiCheckCircle
                              size={14}
                              className="text-emerald-400"
                            />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ✅ SecurityField
function SecurityField({ label, value, icon, isExpanded, onToggle, children }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between px-1">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
          {label}
        </label>
      </div>
      <div
        onClick={onToggle}
        className={`flex items-center gap-3.5 px-5 py-3.5 rounded-xl border transition-all cursor-pointer group/field
                     ${isExpanded ? "bg-white border-gray-200 shadow-sm" : "border-gray-100 bg-gray-100/60"}`}
      >
        <span
          className={`transition-colors ${isExpanded ? "text-gray-950" : "text-gray-400 group-hover/field:text-gray-600"}`}
        >
          {icon}
        </span>
        <p
          className={`text-sm font-semibold transition-colors ${isExpanded ? "text-gray-950" : "text-gray-900"}`}
        >
          {value}
        </p>
      </div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-inner">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ✅ VerificationWorkflow
function VerificationWorkflow({
  placeholder,
  type,
  step,
  setStep,
  onPhoneUpdate,
}) {
  const [value, setValue] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const otpRefs = useRef([]);

  const handleOtpChange = (index, val) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (val && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleSendCode = async () => {
    if (!value) {
      setError("This field is required");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI(
        type === "email"
          ? "/customer/email-verify-request"
          : "/customer/phone-verify-request",
        "POST",
        type === "email" ? { email: value } : { phone_number: value },
      );
      setStep(2);
    } catch (err) {
      setError(err?.message || "Failed to send code");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the 6-digit code");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await clientFetchAPI(
        type === "email" ? "/customer/email-verify" : "/customer/phone-verify",
        "POST",
        type === "email"
          ? { email: value, code }
          : { phone_number: value, code },
      );
      setStep(3);
      // Trigger callback for phone updates
      if (type === "tel" && onPhoneUpdate) {
        onPhoneUpdate(value);
      }
    } catch (err) {
      setError(err?.message || "Invalid code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4" onClick={(e) => e.stopPropagation()}>
      {error && (
        <p className="text-xs text-red-500 font-medium bg-red-50 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}
      {step === 1 ? (
        <div className="space-y-4">
          <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          <button
            onClick={handleSendCode}
            disabled={loading}
            className="w-full bg-gray-950 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Code"}
          </button>
        </div>
      ) : step === 2 ? (
        <div className="space-y-4 text-center">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
            Code sent to <span className="text-gray-950">{value}</span>
          </p>
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (otpRefs.current[i] = el)}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-9 h-11 text-center bg-white border border-gray-200 rounded-lg font-bold outline-none focus:border-gray-950 text-sm"
              />
            ))}
          </div>
          <button
            onClick={() => {
              setStep(1);
              setOtp(["", "", "", "", "", ""]);
              setError("");
            }}
            className="text-[10px] text-gray-400 hover:text-gray-950 underline transition-colors"
          >
            Resend Code
          </button>
          <button
            onClick={handleVerify}
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify & Update"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-2 text-center animate-in zoom-in">
          <FiCheckCircle size={32} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-gray-900 uppercase tracking-tighter">
            Updated Successfully
          </p>
        </div>
      )}
    </div>
  );
}

// ✅ PasswordWorkflow
function PasswordWorkflow({ step, setStep }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpdatePassword = async () => {
    if (!currentPassword) {
      setError("Current password is required");
      return;
    }
    if (!newPassword || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await clientFetchAPI("/customer/change-password", "POST", {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });
      setStep(2);
    } catch (err) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4" onClick={(e) => e.stopPropagation()}>
      {error && (
        <p className="text-xs text-red-500 font-medium bg-red-50 px-3 py-2 rounded-lg">
          {error}
        </p>
      )}
      {step === 1 ? (
        <div className="space-y-3">
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gray-950"
          />
          <button
            onClick={handleUpdatePassword}
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-2 text-center animate-in zoom-in">
          <FiCheckCircle size={32} className="text-emerald-500 mb-2" />
          <p className="text-xs font-bold text-gray-900 uppercase tracking-tighter">
            Password Secured
          </p>
        </div>
      )}
    </div>
  );
}
