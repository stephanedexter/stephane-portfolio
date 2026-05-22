"use client";

export default function LanguageToggle() {
  return (
    <div className="flex items-center gap-2">

      <button className="bg-purple-600 px-3 py-2 rounded-xl text-sm">
        EN
      </button>

      <button className="bg-white/10 border border-white/10 px-3 py-2 rounded-xl text-sm hover:border-purple-500 transition">
        FR
      </button>

    </div>
  );
}