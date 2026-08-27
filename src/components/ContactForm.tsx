"use client";

import { Check, Send } from "lucide-react";
import { FaWhatsapp, FaTelegram } from "react-icons/fa";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { useState } from "react";
import { useI18n, type Lang } from "@/lib/i18n";

const langFlagEmoji: Record<Lang, string> = {
  pt: "🇧🇷",
  en: "🇺🇸",
  es: "🇪🇸",
  ar: "🇸🇦",
  de: "🇩🇪",
  ru: "🇷🇺",
  fr: "🇫🇷",
  it: "🇮🇹",
};

const langNameInPortuguese: Record<Lang, string> = {
  pt: "Português",
  en: "Inglês",
  es: "Espanhol",
  ar: "Árabe",
  de: "Alemão",
  ru: "Russo",
  fr: "Francês",
  it: "Italiano",
};

interface ContactFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

export function ContactForm({ compact = false, onSuccess }: ContactFormProps) {
  const { t, lang } = useI18n();
  const c = t.contact;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [phone, setPhone] = useState("");
  const [hasWhatsapp, setHasWhatsapp] = useState(false);
  const [hasTelegram, setHasTelegram] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const telegram = hasTelegram ? String(data.get("telegram") ?? "") : "";
    const message = String(data.get("message") ?? "");

    const webhook =
      "https://discord.com/api/webhooks/1473937534311600208/x9mYzeJQ7AAqTqaGYXECaCT6hOgKIzy0JSswec1eQ7j0QACSHg4BZZrxCv_P-xItkZlX";

    setStatus("submitting");
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "Gaminza • Contato",
          embeds: [
            {
              color: 0x4ade80,
              fields: [
                { name: "Nome", value: name || "—", inline: false },
                { name: "E-mail", value: email || "—", inline: false },
                {
                  name: "WhatsApp",
                  value: hasWhatsapp ? phone || "—" : "Não informado",
                  inline: false,
                },
                {
                  name: "Telegram",
                  value: hasTelegram ? telegram || "—" : "Não informado",
                  inline: false,
                },
                { name: "Mensagem", value: message || "—", inline: false },
                {
                  name: "Idioma",
                  value: `${langFlagEmoji[lang]} ${langNameInPortuguese[lang]}`,
                  inline: false,
                },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
      if (!res.ok) throw new Error("Falha no envio");
      setStatus("success");
      form.reset();
      setPhone("");
      setHasWhatsapp(false);
      setHasTelegram(false);
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  };

  const toggleClass = (active: boolean, color: string) =>
    `relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 ${active ? color : "bg-white/10"}`;

  if (status === "success") {
    return (
      <div className="text-center animate-in fade-in zoom-in-95 duration-500 bg-[#4ade80] rounded-3xl p-8 md:p-12 min-h-[360px] flex flex-col justify-center">
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-black/10 flex items-center justify-center">
          <Check className="w-10 h-10 text-black" />
        </div>
        <h3 className="text-3xl md:text-4xl font-black mb-4 text-black">{c.successTitle}</h3>
        <p className="text-black/70 max-w-sm mx-auto mb-10">{c.successDesc}</p>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setPhone("");
              setHasWhatsapp(false);
              setHasTelegram(false);
            }}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-black text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-black/80 transition-all active:scale-95"
          >
            {c.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  const inputClass = compact
    ? "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 focus:outline-none focus:border-[#4ade80] transition-all text-sm"
    : "w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#4ade80] transition-all";

  const labelClass = compact
    ? "text-[11px] font-bold uppercase text-gray-500 ml-1"
    : "text-xs font-bold uppercase text-gray-500 ml-1";

  return (
    <form
      className={`space-y-${compact ? "4" : "6"} relative z-10 animate-in fade-in duration-500`}
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <label className={labelClass}>{c.name}</label>
        <input type="text" name="name" required placeholder={c.name} className={inputClass} />
      </div>
      <div className="space-y-2">
        <label className={labelClass}>{c.email}</label>
        <input type="email" name="email" required placeholder={c.email} className={inputClass} />
      </div>

      <div className="space-y-3">
        <label className={labelClass}>{c.prefer}</label>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setHasWhatsapp((v) => !v)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl border transition-all duration-300 ${
              hasWhatsapp
                ? "bg-[#25D366]/10 border-[#25D366]/40 text-white"
                : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
            }`}
          >
            <span className={toggleClass(hasWhatsapp, "bg-[#25D366]")}>
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 ${
                  hasWhatsapp ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </span>
            <span className="text-sm font-bold flex items-center gap-2">
              <FaWhatsapp className="w-4 h-4" /> WhatsApp
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHasTelegram((v) => !v)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-2xl border transition-all duration-300 ${
              hasTelegram
                ? "bg-[#2AABEE]/10 border-[#2AABEE]/40 text-white"
                : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
            }`}
          >
            <span className={toggleClass(hasTelegram, "bg-[#2AABEE]")}>
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-300 ${
                  hasTelegram ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </span>
            <span className="text-sm font-bold flex items-center gap-2">
              <FaTelegram className="w-4 h-4" /> Telegram
            </span>
          </button>
        </div>
      </div>

      {hasWhatsapp && (
        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <label className={labelClass}>{c.phone}</label>
          <PhoneInput
            defaultCountry="br"
            value={phone}
            onChange={(value) => setPhone(value)}
            inputClassName="phone-input-field"
            countrySelectorStyleProps={{
              buttonClassName: "phone-country-button",
              dropdownStyleProps: { className: "phone-country-dropdown" },
            }}
            className="phone-input-wrapper"
            name="phone"
            required
          />
        </div>
      )}

      {hasTelegram && (
        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
          <label className={labelClass}>{c.telegram}</label>
          <input
            type="text"
            name="telegram"
            required
            placeholder={c.telegramPlaceholder}
            className={inputClass}
          />
        </div>
      )}

      <div className="space-y-2">
        <label className={labelClass}>{c.message}</label>
        <textarea
          name="message"
          required
          rows={compact ? 3 : 4}
          placeholder={c.messagePlaceholder}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className={`w-full py-4 font-black uppercase tracking-widest rounded-2xl transition-all flex justify-center items-center gap-3 disabled:cursor-not-allowed ${
          status === "error"
            ? "bg-red-500/20 text-red-400 border border-red-500/30"
            : "bg-white text-black hover:bg-[#4ade80]"
        }`}
      >
        {status === "submitting" ? (
          <>
            <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            <span>{c.sending}</span>
          </>
        ) : status === "error" ? (
          <>
            <span>{c.retry}</span>
            <Send className="w-5 h-5" />
          </>
        ) : (
          <>
            <span>{c.send}</span>
            <Send className="w-5 h-5" />
          </>
        )}
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ${
          status === "error" ? "max-h-24 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400">
          <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
            <span className="font-black">!</span>
          </div>
          <div>
            <p className="font-bold text-sm">{c.errorTitle}</p>
            <p className="text-xs text-red-400/80">{c.errorDesc}</p>
          </div>
        </div>
      </div>
    </form>
  );
}
