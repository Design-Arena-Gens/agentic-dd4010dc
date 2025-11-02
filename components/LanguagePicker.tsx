"use client";

export type UiLanguage = 'en' | 'th' | 'vi';

export default function LanguagePicker({ value, onChange }: { value: UiLanguage; onChange: (v: UiLanguage) => void }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span>Language</span>
      <select value={value} onChange={(e) => onChange(e.target.value as UiLanguage)}>
        <option value="en">English</option>
        <option value="th">???</option>
        <option value="vi">Ti?ng Vi?t</option>
      </select>
    </label>
  );
}
