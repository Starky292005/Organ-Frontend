// src/pages/RecipientRegistration.jsx
import React, { useState } from "react";

const RecipientRegistration = () => {
    const [form, setForm] = useState({
        name: "",
        age: "",
        organNeeded: "",
        bloodType: "",
        hospital: "",
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // Handle input change
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch("http://localhost:5000/api/recipients/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("Recipient registered successfully!");
                setForm({
                    name: "",
                    age: "",
                    organNeeded: "",
                    bloodType: "",
                    hospital: "",
                });
            } else {
                setMessage(data.error || "Something went wrong.");
            }
        } catch (error) {
            console.error(error);
            setMessage("Failed to connect to the backend.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto p-6 bg-white rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Recipient Registration</h2>
            {message && (
                <div
                    className={`p-2 mb-4 rounded ${
                        message.includes("successfully") ? "bg-green-200" : "bg-red-200"
                    }`}
                >
                    {message}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="organNeeded"
                    placeholder="Organ Needed"
                    value={form.organNeeded}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="bloodType"
                    placeholder="Blood Type (e.g. A+, O-)"
                    value={form.bloodType}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    name="hospital"
                    placeholder="Hospital Name"
                    value={form.hospital}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    {loading ? "Registering..." : "Register Recipient"}
                </button>
            </form>
        </div>
    );
};

export default RecipientRegistration;
