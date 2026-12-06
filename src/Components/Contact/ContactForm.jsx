"use client";

import { useActionState, useState, useEffect } from "react";
import { submitContactForm } from "./actions";

const initialState = { success: null, message: "", errors: null };

export default function ContactForm() {
    const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

    const [fields, setFields] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    // Clear fields only on success
    const formKey = state.success ? "reset" : "active";

    useEffect(() => {
        if (state.success) {
            setTimeout(() => {
                setFields({ name: "", email: "", subject: "", message: "" });
            }, 0);
        }
    }, [state.success]);

    return (
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Leave us a Message</h2>
            <p className="text-sm text-gray-500 mb-8">
                Your email address will not be published. Required fields are marked *
            </p>

            {state.message && (
                <div
                    className={`mb-6 p-4 rounded-lg text-sm font-medium ${
                        state.success
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                >
                    {state.message}
                </div>
            )}

            <form key={formKey} action={formAction} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Name *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={fields.name}
                            onChange={handleChange}
                            placeholder="Enter Your Name"
                            className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 transition-all"
                        />
                        {state.errors?.name && (
                            <p className="text-xs text-red-500">{state.errors.name[0]}</p>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Email *</label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={fields.email}
                            onChange={handleChange}
                            placeholder="Enter Your Email"
                            className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 transition-all"
                        />
                        {state.errors?.email && (
                            <p className="text-xs text-red-500">{state.errors.email[0]}</p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Subject *</label>
                    <input
                        type="text"
                        name="subject"
                        required
                        value={fields.subject}
                        onChange={handleChange}
                        placeholder="Enter Your Subject"
                        className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 transition-all"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-gray-700">Your Message *</label>
                    <textarea
                        name="message"
                        required
                        rows="8"
                        value={fields.message}
                        onChange={handleChange}
                        placeholder="Type here..."
                        className="border border-gray-200 p-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 transition-all resize-none"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-primary rounded-lg text-white font-semibold py-3 px-8 shadow-md flex items-center gap-2 active:scale-95 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                    {isPending ? "Sending..." : "Send Message"}
                </button>
            </form>
        </div>
    );
}