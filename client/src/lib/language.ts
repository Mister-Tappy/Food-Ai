import { useSyncExternalStore } from "react";

export type Language = "th" | "en";
const KEY = "foodie_language_v1";
let language: Language = typeof localStorage === "undefined" ? "th" : localStorage.getItem(KEY) === "en" ? "en" : "th";
const listeners = new Set<() => void>();
export function getLanguage(): Language { return language; }
export function setLanguage(value: Language) {
  language = value;
  try { localStorage.setItem(KEY, value); } catch { /* session still works */ }
  document.documentElement.lang = value;
  listeners.forEach((listener) => listener());
}
export function useLanguage() {
  return useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener); }, () => language);
}
const words: Record<string, string> = {
  "หน้าหลัก":"Home", "ช่วยเลือกเมนู":"Choose a meal", "เลือกเมนู":"Choose a meal", "ร้านใกล้เมนู":"Nearby restaurants", "แผนที่":"Map", "ร้านโปรด":"Favorites", "ประวัติการสุ่ม":"Meal history", "โปรไฟล์":"Profile", "เลือกอาหารกลุ่ม":"Group decision", "ตั้งค่า":"Settings", "วันนี้กินอะไรดี?":"What should we eat today?", "ธีม":"Theme", "Food diary":"Food diary", "ไดอารี่":"Food diary", "Rewards":"Rewards", "AI food chat":"AI food chat",
  "เมนูที่เหมาะกับคุณ":"A meal that suits you", "เริ่มเลือกเมนู":"Choose a meal", "ตำแหน่งปัจจุบัน":"Current location", "เลือกตำแหน่ง":"Choose a location", "ค้นหาร้านอาหาร...":"Search restaurants...", "การแจ้งเตือน":"Notifications", "ค้นหา":"Search", "เปลี่ยนตำแหน่งค้นหา":"Change search location",
  "AI food decision":"AI FOOD DECISION", "Typical meal estimate:":"Typical meal estimate:", "Why it matches":"Why it matches", "How the score was calculated":"How the score was calculated", "Find nearby restaurants":"Find nearby restaurants", "Google Maps route":"Google Maps route", "Try another":"Try another", "Save meal":"Save meal", "Not interested":"Not interested", "Change meal":"Change meal", "Nearby restaurant matches":"Nearby restaurant matches", "Best evidence":"Best evidence", "Recommended":"Recommended", "Nearest":"Nearest", "Name":"Name", "Sort":"Sort", "Finding real places for":"Finding real places for", "Open now":"Open now",
};
export function t(value: string, lang: Language = language): string { return lang === "th" ? value : words[value] ?? value; }
