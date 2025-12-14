"use client";

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function sendData() {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, message: message }),
    });

    try {
        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.error("Error sending data:", error);
        return;
    }
    
    
  }

  return (
    <div className="p-8">
      <input
        type="text"
        placeholder="Your Name"
        className="border border-gray-300 p-2 rounded mb-4 w-full"
        onChange={(e) => setName(e.target.value)}
      />
        <input
        type="text"
        value={message}
        placeholder="Your Message"
        className="border border-gray-300 p-2 rounded mb-4 w-full"
        onChange={(e) => setMessage(e.target.value)}
      />

      <p className="mb-4">ชื่อที่กรอก: {name}</p>
      <p className="mb-4">Message: {message}</p>
      <button
        onClick={sendData}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        ส่งข้อมูลไป Backend
      </button>
    </div>
  );
}
