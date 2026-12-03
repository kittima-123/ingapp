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
      setMessage("❌ ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง!");
    } else {
      setLoggedInUser(data.username);
    }
  };

  if (!loggedInUser) {
    return (
      <div className="min-h-screen bg-emerald-50 flex justify-center items-center p-4">
        <div className="w-[390px] bg-white rounded-3xl shadow-xl p-6 border-4 border-emerald-200">
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">🌱</div>
            <h1 className="text-xl font-bold text-emerald-800">เข้าสู่ระบบดูแลต้นไม้</h1>
            <p className="text-xs text-emerald-600 mt-1">กรอก Username และ Password เพื่อเข้าใช้งาน</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Username (kittima)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 text-gray-800"
            />
            <input
              type="password"
              required
              placeholder="Password (6720204005)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-emerald-200 text-gray-800"
            />
            {message && <p className="text-xs text-center text-red-600 font-bold">{message}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold cursor-pointer"
            >
              {loading ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ 🚪"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-emerald-800 text-white px-4 py-2 text-xs flex justify-between items-center sticky top-0 z-50">
        <span>🌱 ผู้ใช้งาน: {loggedInUser}</span>
        <button
          onClick={() => { setLoggedInUser(null); setUsername(""); setPassword(""); }}
          className="bg-red-500 px-3 py-1 rounded-lg font-bold cursor-pointer"
        >
          ออกจากระบบ
        </button>
      </div>
      {children}
    </>
  );
}
