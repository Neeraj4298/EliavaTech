"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface IndustrySystemDiagramProps {
  slug: string;
}

export function IndustrySystemDiagram({ slug }: IndustrySystemDiagramProps) {
  const reduced = useReducedMotion();

  const drawProps = reduced
    ? {}
    : {
        pathLength: 1,
        strokeDasharray: "1",
        initial: { strokeDashoffset: 1 },
        animate: { strokeDashoffset: 0 },
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
      };

  const pulseProps = (delay = 0) =>
    reduced
      ? {}
      : {
          animate: { opacity: [0.45, 1, 0.45] },
          transition: {
            duration: 2.6,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-input border border-border bg-surface-2/40 px-4 py-5 sm:px-6">
      <div className="mb-2 flex w-full items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text-muted">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span>System Architecture Preview</span>
        </span>
        <span className="font-mono text-xs font-medium text-primary">2D Blueprint</span>
      </div>

      <div className="mx-auto flex w-full max-w-[460px] items-center justify-center py-1">
        {slug === "clinics" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="8" y="14" width="136" height="132" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="20" y="26" width="22" height="22" rx="6" fill="var(--primary)" fillOpacity="0.14" />
            <path d="M31 32V42M26 37H36" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" />
            <text x="48" y="36" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Doctor Schedule</text>
            <text x="48" y="47" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">Online Slot Picker</text>
            <rect x="20" y="60" width="52" height="24" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="31" y="75" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">10:00</text>
            <motion.rect x="80" y="60" width="52" height="24" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="91" y="75" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="600">10:30</text>
            <rect x="20" y="92" width="52" height="24" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="31" y="107" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">11:00</text>
            <rect x="80" y="92" width="52" height="24" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="91" y="107" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">11:30</text>
            <line x1="144" y1="78" x2="174" y2="78" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M144 78H174" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" {...drawProps} />
            <circle cx="174" cy="78" r="3.5" fill="var(--primary)" />
            <rect x="174" y="30" width="98" height="98" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="190" cy="48" r="7" fill="var(--success)" fillOpacity="0.16" />
            <path d="M187 48L189.2 50.2L193.5 45.8" stroke="var(--success)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="202" y="51" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">WhatsApp</text>
            <text x="184" y="70" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">2h Reminder Sent</text>
            <text x="184" y="83" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">+ Map Pin Link</text>
            <rect x="184" y="96" width="76" height="18" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="195" y="108" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ Confirmed</text>
          </svg>
        )}

        {slug === "real-estate" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="8" y="14" width="128" height="132" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="22" y="28" width="100" height="58" rx="6" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <motion.path d="M46 86V40H74V86M74 52H98V86" stroke="var(--primary)" strokeWidth="1.85" strokeLinejoin="round" {...drawProps} />
            <rect x="53" y="48" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.4" />
            <rect x="62" y="48" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.4" />
            <rect x="53" y="58" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.4" />
            <rect x="62" y="58" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.4" />
            <rect x="22" y="96" width="46" height="18" rx="4" fill="var(--primary)" />
            <text x="30" y="108" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">3 BHK</text>
            <rect x="74" y="96" width="48" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="80" y="108" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Brochure</text>
            <text x="22" y="130" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Floor Plans & Maps</text>
            <line x1="136" y1="80" x2="166" y2="80" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M136 80H166" stroke="var(--primary)" strokeWidth="2" {...drawProps} />
            <circle cx="166" cy="80" r="3.5" fill="var(--primary)" />
            <rect x="166" y="22" width="106" height="116" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="178" y="42" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Lead CRM Board</text>
            <rect x="178" y="52" width="82" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="188" cy="63" r="3" fill="var(--primary)" />
            <text x="196" y="66" fill="var(--text)" fontSize="8.5" fontFamily="monospace">PDF Sent (5s)</text>
            <motion.rect x="178" y="80" width="82" height="22" rx="5" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="1.2" {...pulseProps(0.3)} />
            <circle cx="188" cy="91" r="3" fill="var(--primary)" />
            <text x="196" y="94" fill="var(--primary)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Site Visit Set</text>
            <rect x="178" y="108" width="82" height="20" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="192" y="121" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ Booked</text>
          </svg>
        )}

        {slug === "restaurants" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="12" y="12" width="116" height="136" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="52" y="19" width="36" height="4" rx="2" fill="var(--border)" />
            <rect x="24" y="32" width="24" height="24" rx="5" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="1.2" />
            <rect x="29" y="37" width="6" height="6" fill="var(--primary)" />
            <rect x="37" y="37" width="6" height="6" fill="var(--primary)" />
            <rect x="29" y="45" width="6" height="6" fill="var(--primary)" />
            <text x="56" y="43" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">QR Menu</text>
            <text x="56" y="54" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Table #04</text>
            <rect x="24" y="66" width="92" height="20" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="35" cy="76" r="4" fill="var(--success)" />
            <text x="45" y="79" fill="var(--text)" fontSize="8.5" fontFamily="monospace">2x Main Course</text>
            <rect x="24" y="92" width="92" height="20" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="35" cy="102" r="4" fill="var(--primary)" />
            <text x="45" y="105" fill="var(--text)" fontSize="8.5" fontFamily="monospace">1x Beverage</text>
            <motion.rect x="24" y="118" width="92" height="20" rx="5" fill="var(--primary)" {...pulseProps(0.15)} />
            <text x="42" y="131" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">UPI Order →</text>
            <line x1="128" y1="80" x2="162" y2="80" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M128 80H162" stroke="var(--primary)" strokeWidth="2" {...drawProps} />
            <circle cx="162" cy="80" r="3.5" fill="var(--primary)" />
            <rect x="162" y="26" width="108" height="108" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="174" y="46" fill="var(--primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">KOT #108 · Live</text>
            <rect x="174" y="56" width="84" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="182" y="70" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Kitchen Alert</text>
            <rect x="174" y="86" width="84" height="22" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="181" y="100" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ 0% Commission</text>
          </svg>
        )}

        {slug === "education" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="10" y="16" width="130" height="128" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="22" y="28" width="106" height="26" rx="6" fill="var(--primary)" fillOpacity="0.14" />
            <text x="32" y="44" fill="var(--primary)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Course Catalogue</text>
            <rect x="22" y="64" width="106" height="24" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="30" y="79" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Batch A · Syllabus</text>
            <motion.rect x="22" y="96" width="106" height="24" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="34" y="111" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">Book Demo Class</text>
            <line x1="140" y1="80" x2="168" y2="80" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M140 80H168" stroke="var(--primary)" strokeWidth="2" {...drawProps} />
            <circle cx="168" cy="80" r="3.5" fill="var(--primary)" />
            <rect x="168" y="26" width="102" height="108" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="180" y="46" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Admissions CRM</text>
            <rect x="180" y="56" width="78" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="188" y="70" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Demo Link Sent</text>
            <rect x="180" y="86" width="78" height="22" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="190" y="100" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ Enrolled</text>
          </svg>
        )}

        {slug === "retail" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="10" y="14" width="132" height="132" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="22" y="26" width="50" height="54" rx="6" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <rect x="30" y="34" width="34" height="22" rx="4" fill="var(--primary)" fillOpacity="0.2" />
            <text x="31" y="71" fill="var(--text)" fontSize="8.5" fontFamily="monospace">SKU-01</text>
            <rect x="80" y="26" width="50" height="54" rx="6" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <rect x="88" y="34" width="34" height="22" rx="4" fill="var(--primary)" fillOpacity="0.2" />
            <text x="89" y="71" fill="var(--text)" fontSize="8.5" fontFamily="monospace">SKU-02</text>
            <motion.rect x="22" y="90" width="108" height="24" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="36" y="105" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">Razorpay UPI Pay</text>
            <text x="24" y="131" fill="var(--success)" fontSize="8.5" fontFamily="monospace">✓ Live Stock Sync</text>
            <line x1="142" y1="80" x2="168" y2="80" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M142 80H168" stroke="var(--primary)" strokeWidth="2" {...drawProps} />
            <circle cx="168" cy="80" r="3.5" fill="var(--primary)" />
            <rect x="168" y="24" width="102" height="112" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="180" y="44" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">GST Tax Invoice</text>
            <rect x="180" y="54" width="78" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="188" y="68" fill="var(--text)" fontSize="8.5" fontFamily="monospace">CGST / SGST PDF</text>
            <rect x="180" y="84" width="78" height="22" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="188" y="98" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ Dispatched</text>
          </svg>
        )}

        {slug === "manufacturing" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="10" y="14" width="132" height="132" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="22" y="34" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">B2B Spec Catalogue</text>
            <rect x="22" y="44" width="108" height="20" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="30" y="57" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Datasheet · ISO Specs</text>
            <rect x="22" y="70" width="108" height="20" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="30" y="83" fill="var(--text)" fontSize="8.5" fontFamily="monospace">MOQ & Bulk Quote Cart</text>
            <motion.rect x="22" y="98" width="108" height="24" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="36" y="113" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">Submit Bulk RFQ</text>
            <line x1="142" y1="80" x2="168" y2="80" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M142 80H168" stroke="var(--primary)" strokeWidth="2" {...drawProps} />
            <circle cx="168" cy="80" r="3.5" fill="var(--primary)" />
            <rect x="168" y="24" width="102" height="112" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="180" y="44" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Order Pipeline</text>
            <rect x="180" y="54" width="78" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="188" y="68" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Quotation Sent</text>
            <rect x="180" y="84" width="78" height="22" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="186" y="98" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ LR Dispatched</text>
          </svg>
        )}

        {slug === "professional-services" && (
          <svg viewBox="0 0 280 160" fill="none" className="h-auto w-full" aria-hidden="true">
            <rect x="10" y="14" width="132" height="132" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="22" y="34" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Consultation Portal</text>
            <rect x="22" y="44" width="108" height="20" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="30" y="57" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Advisory & Case Intake</text>
            <rect x="22" y="70" width="108" height="20" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="30" y="83" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Google Calendar Sync</text>
            <motion.rect x="22" y="98" width="108" height="24" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="34" y="113" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">Book Google Meet</text>
            <line x1="142" y1="80" x2="168" y2="80" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
            <motion.path d="M142 80H168" stroke="var(--primary)" strokeWidth="2" {...drawProps} />
            <circle cx="168" cy="80" r="3.5" fill="var(--primary)" />
            <rect x="168" y="24" width="102" height="112" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="180" y="44" fill="var(--text)" fontSize="9.5" fontFamily="monospace" fontWeight="600">Client Onboarding</text>
            <rect x="180" y="54" width="78" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="188" y="68" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Meet Link Ready</text>
            <rect x="180" y="84" width="78" height="22" rx="5" fill="var(--success)" fillOpacity="0.15" />
            <text x="186" y="98" fill="var(--success)" fontSize="8.5" fontFamily="monospace" fontWeight="600">✓ Docs Verified</text>
          </svg>
        )}
      </div>

      <div className="mt-2 flex w-full items-center justify-between border-t border-border/70 pt-2.5 font-mono text-xs text-text-muted">
        <span>Next.js + WhatsApp + Razorpay</span>
        <span className="font-medium text-success">100% Owned Code</span>
      </div>
    </div>
  );
}
