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
    <div className="relative flex h-full min-h-[250px] w-full flex-col justify-between overflow-hidden rounded-input border border-border bg-surface-2/40 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span>System Architecture Preview</span>
        </span>
        <span className="font-mono text-[11px] text-primary">2D Blueprint</span>
      </div>

      <div className="my-auto flex items-center justify-center py-2">
        {slug === "clinics" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            <rect x="12" y="18" width="136" height="128" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="24" y="30" width="22" height="22" rx="6" fill="var(--primary)" fillOpacity="0.12" />
            <path d="M35 36V46M30 41H40" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" />
            <rect x="54" y="33" width="56" height="6" rx="3" fill="var(--text)" fillOpacity="0.8" />
            <rect x="54" y="44" width="38" height="4" rx="2" fill="var(--text-muted)" fillOpacity="0.45" />
            <rect x="24" y="64" width="52" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="35" y="78" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">10:00</text>
            <motion.rect x="84" y="64" width="52" height="22" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="95" y="78" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="600">10:30</text>
            <rect x="24" y="94" width="52" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="35" y="108" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">11:00</text>
            <rect x="84" y="94" width="52" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="95" y="108" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">11:30</text>
            <motion.path d="M136 75H172" stroke="var(--primary)" strokeWidth="1.75" strokeLinecap="round" {...drawProps} />
            <circle cx="172" cy="75" r="3" fill="var(--primary)" />
            <rect x="172" y="38" width="96" height="88" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="188" cy="56" r="7" fill="var(--success)" fillOpacity="0.15" />
            <path d="M185 56L187.2 58.2L191.5 53.8" stroke="var(--success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="200" y="59" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">WhatsApp</text>
            <rect x="184" y="72" width="72" height="5" rx="2.5" fill="var(--text)" fillOpacity="0.7" />
            <rect x="184" y="83" width="54" height="5" rx="2.5" fill="var(--text-muted)" fillOpacity="0.45" />
            <rect x="184" y="98" width="64" height="16" rx="4" fill="var(--success)" fillOpacity="0.14" />
            <text x="192" y="109" fill="var(--success)" fontSize="8" fontFamily="monospace" fontWeight="600">Confirmed</text>
          </svg>
        )}

        {slug === "real-estate" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            <rect x="12" y="18" width="124" height="128" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="26" y="32" width="96" height="56" rx="6" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <motion.path d="M48 88V44H74V88M74 54H98V88" stroke="var(--primary)" strokeWidth="1.75" strokeLinejoin="round" {...drawProps} />
            <rect x="55" y="51" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.35" />
            <rect x="63" y="51" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.35" />
            <rect x="55" y="61" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.35" />
            <rect x="63" y="61" width="6" height="6" rx="1" fill="var(--primary)" fillOpacity="0.35" />
            <rect x="26" y="98" width="44" height="16" rx="4" fill="var(--primary)" />
            <text x="34" y="109" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">3 BHK</text>
            <rect x="76" y="98" width="46" height="16" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="83" y="109" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">Brochure</text>
            <rect x="26" y="122" width="76" height="5" rx="2.5" fill="var(--text-muted)" fillOpacity="0.4" />
            <motion.path d="M136 82H164" stroke="var(--primary)" strokeWidth="1.75" {...drawProps} />
            <circle cx="164" cy="82" r="3" fill="var(--primary)" />
            <rect x="164" y="26" width="104" height="112" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="176" y="44" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Lead CRM Board</text>
            <rect x="176" y="54" width="80" height="20" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="186" cy="64" r="3" fill="var(--primary)" />
            <text x="194" y="67" fill="var(--text)" fontSize="8" fontFamily="monospace">PDF Sent (5s)</text>
            <motion.rect x="176" y="80" width="80" height="20" rx="5" fill="var(--primary)" fillOpacity="0.12" stroke="var(--primary)" strokeWidth="1" {...pulseProps(0.3)} />
            <circle cx="186" cy="90" r="3" fill="var(--primary)" />
            <text x="194" y="93" fill="var(--primary)" fontSize="8" fontFamily="monospace" fontWeight="600">Site Visit Set</text>
            <rect x="176" y="106" width="80" height="20" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="186" cy="116" r="3" fill="var(--success)" />
            <text x="194" y="119" fill="var(--success)" fontSize="8" fontFamily="monospace">Booked</text>
          </svg>
        )}

        {slug === "restaurants" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            {/* Left: Mobile QR Menu & Direct UPI Checkout Screen */}
            <rect x="18" y="14" width="108" height="136" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="54" y="21" width="36" height="4" rx="2" fill="var(--border)" />
            <rect x="30" y="34" width="24" height="24" rx="5" fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="1" />
            <rect x="35" y="39" width="6" height="6" fill="var(--primary)" />
            <rect x="43" y="39" width="6" height="6" fill="var(--primary)" />
            <rect x="35" y="47" width="6" height="6" fill="var(--primary)" />
            <text x="62" y="45" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">QR Menu</text>
            <text x="62" y="55" fill="var(--text-muted)" fontSize="7.5" fontFamily="monospace">Table #04</text>
            <rect x="30" y="68" width="84" height="20" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="41" cy="78" r="4" fill="var(--success)" fillOpacity="0.3" />
            <rect x="50" y="75" width="40" height="5" rx="2.5" fill="var(--text)" fillOpacity="0.75" />
            <rect x="30" y="94" width="84" height="20" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <circle cx="41" cy="104" r="4" fill="var(--primary)" fillOpacity="0.3" />
            <rect x="50" y="101" width="36" height="5" rx="2.5" fill="var(--text)" fillOpacity="0.75" />
            <motion.rect x="30" y="122" width="84" height="18" rx="5" fill="var(--primary)" {...pulseProps(0.15)} />
            <text x="44" y="134" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">UPI Order →</text>

            {/* 2D Connector */}
            <motion.path d="M126 82H164" stroke="var(--primary)" strokeWidth="1.75" {...drawProps} />
            <circle cx="164" cy="82" r="3" fill="var(--primary)" />

            {/* Right: Kitchen Order Ticket & 0% Commission Badge */}
            <rect x="164" y="30" width="102" height="104" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="176" y="48" fill="var(--primary)" fontSize="8.5" fontFamily="monospace" fontWeight="600">KOT #108</text>
            <rect x="176" y="58" width="78" height="22" rx="5" fill="var(--surface-2)" />
            <text x="184" y="72" fill="var(--text)" fontSize="8" fontFamily="monospace">Kitchen Alert</text>
            <rect x="176" y="88" width="78" height="22" rx="5" fill="var(--success)" fillOpacity="0.14" />
            <text x="183" y="102" fill="var(--success)" fontSize="8" fontFamily="monospace" fontWeight="600">0% Commission</text>
          </svg>
        )}

        {slug === "education" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            <rect x="14" y="20" width="126" height="124" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="26" y="32" width="102" height="26" rx="6" fill="var(--primary)" fillOpacity="0.12" />
            <text x="36" y="48" fill="var(--primary)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Course Catalogue</text>
            <rect x="26" y="68" width="102" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="34" y="82" fill="var(--text)" fontSize="8" fontFamily="monospace">Batch A · Syllabus</text>
            <motion.rect x="26" y="98" width="102" height="22" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="36" y="112" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">Book Demo Class</text>
            <motion.path d="M140 82H168" stroke="var(--primary)" strokeWidth="1.75" {...drawProps} />
            <circle cx="168" cy="82" r="3" fill="var(--primary)" />
            <rect x="168" y="30" width="98" height="104" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="180" y="48" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Admissions CRM</text>
            <rect x="180" y="58" width="74" height="20" rx="5" fill="var(--surface-2)" />
            <text x="188" y="71" fill="var(--text)" fontSize="8" fontFamily="monospace">Demo Link Sent</text>
            <rect x="180" y="86" width="74" height="20" rx="5" fill="var(--success)" fillOpacity="0.14" />
            <text x="188" y="99" fill="var(--success)" fontSize="8" fontFamily="monospace" fontWeight="600">Enrolled</text>
          </svg>
        )}

        {slug === "retail" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            <rect x="14" y="18" width="128" height="128" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <rect x="26" y="30" width="48" height="52" rx="6" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <rect x="34" y="38" width="32" height="22" rx="4" fill="var(--primary)" fillOpacity="0.18" />
            <text x="34" y="73" fill="var(--text)" fontSize="8" fontFamily="monospace">SKU-01</text>
            <rect x="82" y="30" width="48" height="52" rx="6" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <rect x="90" y="38" width="32" height="22" rx="4" fill="var(--primary)" fillOpacity="0.18" />
            <text x="90" y="73" fill="var(--text)" fontSize="8" fontFamily="monospace">SKU-02</text>
            <motion.rect x="26" y="94" width="104" height="22" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="42" y="108" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">Razorpay UPI Pay</text>
            <text x="28" y="132" fill="var(--success)" fontSize="8" fontFamily="monospace">Live Stock Sync: Active</text>
            <motion.path d="M142 82H168" stroke="var(--primary)" strokeWidth="1.75" {...drawProps} />
            <circle cx="168" cy="82" r="3" fill="var(--primary)" />
            <rect x="168" y="28" width="98" height="108" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="180" y="46" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">GST Tax Invoice</text>
            <rect x="180" y="56" width="74" height="20" rx="5" fill="var(--surface-2)" />
            <text x="188" y="69" fill="var(--text)" fontSize="8" fontFamily="monospace">CGST / SGST PDF</text>
            <rect x="180" y="84" width="74" height="20" rx="5" fill="var(--success)" fillOpacity="0.14" />
            <text x="188" y="97" fill="var(--success)" fontSize="8" fontFamily="monospace" fontWeight="600">Dispatched</text>
          </svg>
        )}

        {slug === "manufacturing" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            <rect x="14" y="18" width="128" height="128" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="26" y="38" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">B2B Spec Catalogue</text>
            <rect x="26" y="48" width="104" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="33" y="60" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">Datasheet · ISO Specs</text>
            <rect x="26" y="72" width="104" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="33" y="84" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">MOQ & Bulk Quote Cart</text>
            <motion.rect x="26" y="100" width="104" height="22" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="38" y="114" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">Submit Bulk RFQ</text>
            <motion.path d="M142 82H168" stroke="var(--primary)" strokeWidth="1.75" {...drawProps} />
            <circle cx="168" cy="82" r="3" fill="var(--primary)" />
            <rect x="168" y="28" width="98" height="108" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="180" y="46" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Order Pipeline</text>
            <rect x="180" y="58" width="74" height="20" rx="5" fill="var(--surface-2)" />
            <text x="188" y="71" fill="var(--text)" fontSize="8" fontFamily="monospace">Quotation Sent</text>
            <rect x="180" y="86" width="74" height="20" rx="5" fill="var(--success)" fillOpacity="0.14" />
            <text x="188" y="99" fill="var(--success)" fontSize="8" fontFamily="monospace" fontWeight="600">LR Dispatched</text>
          </svg>
        )}

        {slug === "professional-services" && (
          <svg viewBox="0 0 280 165" fill="none" className="h-auto w-full max-w-[280px]" aria-hidden="true">
            <rect x="14" y="18" width="128" height="128" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
            <text x="26" y="38" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Consultation Portal</text>
            <rect x="26" y="48" width="104" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="33" y="60" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">Advisory & Case Intake</text>
            <rect x="26" y="72" width="104" height="18" rx="4" fill="var(--surface-2)" stroke="var(--border)" strokeWidth="1" />
            <text x="33" y="84" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">Google Calendar Sync</text>
            <motion.rect x="26" y="100" width="104" height="22" rx="5" fill="var(--primary)" {...pulseProps(0.2)} />
            <text x="38" y="114" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">Book Google Meet</text>
            <motion.path d="M142 82H168" stroke="var(--primary)" strokeWidth="1.75" {...drawProps} />
            <circle cx="168" cy="82" r="3" fill="var(--primary)" />
            <rect x="168" y="28" width="98" height="108" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="180" y="46" fill="var(--text)" fontSize="8.5" fontFamily="monospace" fontWeight="600">Client Onboarding</text>
            <rect x="180" y="58" width="74" height="20" rx="5" fill="var(--surface-2)" />
            <text x="188" y="71" fill="var(--text)" fontSize="8" fontFamily="monospace">Meet Link Ready</text>
            <rect x="180" y="86" width="74" height="20" rx="5" fill="var(--success)" fillOpacity="0.14" />
            <text x="188" y="99" fill="var(--success)" fontSize="8" fontFamily="monospace" fontWeight="600">Docs Verified</text>
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border/70 pt-2.5 font-mono text-[11px] text-text-muted">
        <span>Next.js + Automation</span>
        <span className="text-success">100% Owned Code</span>
      </div>
    </div>
  );
}
