"use client";

import { useState } from "react";
import Image from "next/image";
import api from "@/lib/api";

type FormState = { name: string; phone: string; question: string };
type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full px-4 py-3 rounded-[50px] text-sm text-white outline-none bg-transparent border border-steel placeholder:text-white/40 focus:border-steel focus:border-2 transition-colors font-inter";

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    question: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.question.trim())
      newErrors.question = "Please enter your question";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setStatus("loading");
    try {
      await api.post("/contact", form);
      setStatus("success");
      setForm({ name: "", phone: "", question: "" });
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="overflow-hidden mt-[77px] md:mt-[93px] lg:mt-[192px]">
      <h2 className="font-kyiv uppercase md:mb-[42px] text-[#F5F5F5] ml-[20px] md:ml-[100px] lg:ml-[487px] lg:p-0 mb-[11px] leading-[133%] text-[30px] md:text-[60px] lg:text-[90px] tracking-normal">
        ANY QUESTIONS?
      </h2>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-start md:gap-8 px-[13px] sm:px-0">
        {/* Form — appears BELOW the paragraph on mobile (flex-col-reverse),
            LEFT of it on sm+ (flex-row) */}
        <div className="flex flex-col md:gap-4  w-full max-w-[324px] sm:max-w-none sm:w-full md:max-w-[598px] sm:min-w-0 sm:ml-[13px] lg:ml-[126px]">
          {status === "success" && (
            <div className="px-4 py-3 rounded-2xl border border-steel/40 bg-steel/10 text-sm text-steel-light font-inter">
              ✓ Message sent! We'll be in touch soon.
            </div>
          )}
          {status === "error" && (
            <div className="px-4 py-3 rounded-2xl border border-wood-bark/40 bg-wood-bark/10 text-sm text-wood-sand font-inter">
              Something went wrong. Please try again.
            </div>
          )}

          <div>
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => {
                setForm((f) => ({ ...f, name: e.target.value }));
                setErrors((e) => ({ ...e, name: "" }));
              }}
              className={`${inputClass} ${errors.name ? "border-wood-bark" : ""}`}
            />
            {errors.name && (
              <p className="text-xs text-wood-sand mt-1 pl-4 font-inter">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Your telephone number"
              value={form.phone}
              onChange={(e) => {
                setForm((f) => ({ ...f, phone: e.target.value }));
                setErrors((e) => ({ ...e, phone: "" }));
              }}
              className={`${inputClass} ${errors.phone ? "border-wood-bark" : ""}`}
            />
            {errors.phone && (
              <p className="text-xs text-wood-sand mt-1 pl-4 font-inter">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <textarea
              placeholder="Your question"
              rows={5}
              value={form.question}
              onChange={(e) => {
                setForm((f) => ({ ...f, question: e.target.value }));
                setErrors((e) => ({ ...e, question: "" }));
              }}
              className={`w-full px-4 py-3 rounded-2xl text-sm text-white outline-none bg-transparent border placeholder:text-white/40 transition-colors resize-none focus:outline-none ${
                errors.question
                  ? "border-wood-bark focus:border-wood-bark"
                  : "border-steel focus:border-steel"
              }`}
            />
            {errors.question && (
              <p className="text-xs text-wood-sand mt-1 pl-4 font-inter">
                {errors.question}
              </p>
            )}
          </div>

          <div className="pb-10 md:pb-2">
            <button
              onClick={handleSubmit}
              disabled={status === "loading"}
              className="flex items-center justify-center bg-steel text-[#F5F5F5] rounded-[42px] w-[92px] h-[34px] md:w-[140px] md:h-[44px] lg:w-[216px] lg:h-[58px] transition-opacity hover:opacity-80 disabled:opacity-50"
            >
              <span className="font-inter font-bold text-[15px] md:text-[22px] lg:text-[30px] leading-[100%] tracking-normal">
                {status === "loading" ? "..." : "Send"}
              </span>
            </button>
          </div>
        </div>

        {/* Paragraph + image — single copy, reflows via flex order above */}
        <div className="flex flex-col justify-between sm:h-full sm:pr-4 md:pr-0 w-full sm:max-w-[546px] sm:ml-[126px] sm:mr-[106px]">
          <p className="font-inter font-medium text-[15px] sm:text-[30px] leading-relaxed sm:leading-[139%] tracking-normal text-white text-left sm:text-right mb-[46px] sm:mb-0">
            Write to us and we will be sure to answer all your questions and
            give you a comprehensive consultation.
          </p>
          <div className="hidden sm:flex justify-end mt-auto overflow-visible">
            <Image
              src="/images/image.svg"
              alt="Wood slice"
              width={477}
              height={482}
              className="object-contain opacity-90 w-[280px] h-auto md:w-[340px] lg:w-[477px] md:-mb-37 origin-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
