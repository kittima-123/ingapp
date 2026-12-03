"use client";

import React, { useState } from "react";
import { createClient } from "./supabase/client";

export default function LoginGate({ children }: { children: React.ReactNode }) {
  const [supabase] = useState(() => createClient());
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ฟังก์ชันเข้าสู่ระบบ (เช็กจากตาราง tbluser)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { data, error } = await supabase
      .from("tbluser")
      .select("*")
      .eq("username", username)
      .eq("password", password)
      .single();

    setLoading(false);

    if (error || !data) {
      setMessage("❌ ชื่อผู้ใช้ (Username) หรือรหัสผ่านไม่ถูกต้อง!");
    } else {
      setLoggedInUser(data.username);
    }
  };

  // หน้าจอเข้าสู่ระบบ (กรอก Username และ Password)
  if (!loggedInUser) {
    return (
      <div className="min-h-screen bg-emerald-50 flex justify-center items-center p-4">
        <div className="w-[390px] bg-white rounded-3xl shadow-xl p-6 border-4 border-emerald-200">
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">🌱</div>
            <h1 className="text-xl font-bold text-emerald-800">
              เข้าสู่ระบบดูแลต้นไม้
            </h1>
            <p className="text-xs text-emerald-600 mt-1">
              กรุณากรอก Username และ Password
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-emerald-900 mb-1">
                ชื่อผู้ใช้ (Username)
              </label>
              <input
                type="text"
                required
                placeholder="เช่น kittima"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-emerald-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-900 mb-1">
                รหัสผ่าน (Password)
              </label>
              <input
                type="password"
                required
                placeholder="เช่น 6720204005"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-emerald-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>

            {message && (
              <p className="text-xs text-center p-2 rounded-lg bg-red-50 text-red-600 font-bold">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow transition cursor-pointer"
            >
              {loading ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ 🚪"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // เมื่อเข้าสู่ระบบสำเร็จ -> แสดงแถบชื่อผู้ใช้ด้านบน + แอปดูแลต้นไม้ของคุณ
  return (
    <>
      <div className="bg-emerald-800 text-white px-4 py-2 text-xs flex justify-between items-center sticky top-0 z-50">
        <span>🌱 ยินดีต้อนรับ: {loggedInUser}</span>
        <button
          onClick={() => {
            setLoggedInUser(null);
            setUsername("");
            setPassword("");
          }}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg font-bold cursor-pointer transition"
        >
          ออกจากระบบ
        </button>
      </div>
      {children}
    </>
  );
}
