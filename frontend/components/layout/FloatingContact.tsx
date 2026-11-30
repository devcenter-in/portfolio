
"use client";

import { useState } from "react";
import {
  MessageCircle,
  Phone,
  X,
  ArrowUpRight,
} from "lucide-react";

const CONTACT_PHONE = "+918972982503";
const WHATSAPP_MESSAGE =
  "Hello Dev Center! I'm interested in your services.";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = `+${CONTACT_PHONE}`;
  const whatsappUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Contact options */}
      <div
        className={`w-65 origin-bottom-right rounded-2xl border border-neutral-200 bg-white p-3 shadow-2xl shadow-black/10 transition-all duration-300 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-95 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="px-2 pb-3">
          <p className="text-sm font-bold text-neutral-900">
            Let&apos;s talk!
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Choose how you&apos;d like to reach us.
          </p>
        </div>

        {/* Call option */}
        <a
          href={`tel:${phoneNumber}`}
          tabIndex={isOpen ? 0 : -1}
          className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-neutral-50"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
            <Phone size={19} />
          </span>

          <span className="flex-1">
            <span className="block text-sm font-semibold text-neutral-900">
              Call us
            </span>
            <span className="mt-0.5 block text-xs text-neutral-500">
              Talk to our team
            </span>
          </span>

          <ArrowUpRight
            size={16}
            className="text-neutral-400 transition group-hover:text-primary-600"
          />
        </a>

        {/* WhatsApp option */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isOpen ? 0 : -1}
          className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-neutral-50"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
            <MessageCircle size={19} />
          </span>

          <span className="flex-1">
            <span className="block text-sm font-semibold text-neutral-900">
              WhatsApp
            </span>
            <span className="mt-0.5 block text-xs text-neutral-500">
              Send us a message
            </span>
          </span>

          <ArrowUpRight
            size={16}
            className="text-neutral-400 transition group-hover:text-green-600"
          />
        </a>

        <div className="mt-2 border-t border-neutral-100 px-2 pt-3">
          <p className="text-center text-[10px] text-neutral-400">
            Dev Center · We Build. You Grow.
          </p>
        </div>
      </div>

      {/* Floating button */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
        aria-expanded={isOpen}
        className="group flex items-center gap-3 rounded-full bg-[#171717] py-3 pl-4 pr-5 text-white shadow-xl shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-600 hover:shadow-primary-600/25 hover:text-black"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
          {isOpen ? (
            <X size={20} />
          ) : (
            <MessageCircle size={20} />
          )}
        </span>

        <span className="flex flex-col text-left">
          <span className="text-sm font-semibold leading-5">
            {isOpen ? "Close" : "Let's talk"}
          </span>
          <span className={`text-[10px]`}>
            {isOpen ? "Contact options" : "We're here to help"}
          </span>
        </span>
      </button>
    </div>
  );
}
