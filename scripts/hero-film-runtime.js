// Deterministic 60fps Flat-2D Macro-Zoom Hero Film Engine (1:1 with video-reference/screen-capture.webm)
(() => {
  const SVGS = {
    monogram: `<svg viewBox="0 0 48 48" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="32" height="8" rx="2" fill="var(--gold)"/><rect x="8" y="20" width="24" height="8" rx="2" fill="var(--text)"/><rect x="8" y="32" width="32" height="8" rx="2" fill="var(--text)"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.49 7 9.71C7 10.93 7.89 12.11 8.01 12.27C8.14 12.44 9.76 14.94 12.25 16.01C14.34 16.92 14.77 16.74 15.22 16.7C15.67 16.66 16.68 16.1 16.89 15.52C17.1 14.94 17.1 14.45 17.04 14.34C16.97 14.24 16.81 14.18 16.56 14.05C16.31 13.93 15.09 13.33 14.87 13.25C14.64 13.17 14.48 13.12 14.31 13.37C14.15 13.62 13.67 14.18 13.53 14.34C13.38 14.51 13.24 14.53 12.99 14.4C12.74 14.28 11.94 14.01 10.99 13.17C10.25 12.51 9.75 11.7 9.61 11.45C9.47 11.2 9.59 11.07 9.72 10.94C9.83 10.83 9.97 10.65 10.09 10.51C10.21 10.37 10.26 10.26 10.34 10.1C10.42 9.93 10.38 9.79 10.32 9.66C10.26 9.54 9.77 8.32 9.56 7.82C9.36 7.34 9.16 7.35 9.01 7.34C8.86 7.33 8.7 7.33 8.53 7.33Z" fill="#25D366"/></svg>`,
    "google-calendar": `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 3H6C4.34 3 3 4.34 3 6V18C3 19.66 4.34 21 6 21H16L21 16V6C21 4.34 19.66 3 18 3Z" fill="#4285F4"/><path d="M21 6C21 4.34 19.66 3 18 3H16V16H21V6Z" fill="#FBBC04"/><path d="M3 16V18C3 19.66 4.34 21 6 21H16V16H3Z" fill="#34A853"/><path d="M16 21L21 16H16V21Z" fill="#EA4335"/><rect x="6.5" y="6.5" width="11" height="11" rx="1.2" fill="#FFFFFF"/><path d="M8.1 10.6C8.5 10.1 9.1 9.8 9.9 9.8C11.1 9.8 11.9 10.5 11.9 11.5C11.9 12.2 11.5 12.7 10.9 12.9C11.6 13.1 12.1 13.7 12.1 14.5C12.1 15.6 11.1 16.3 9.9 16.3C9 16.3 8.3 15.9 7.9 15.3L8.9 14.6C9.1 15 9.5 15.2 9.9 15.2C10.5 15.2 10.9 14.9 10.9 14.4C10.9 13.9 10.5 13.6 9.8 13.6H9.2V12.5H9.8C10.4 12.5 10.7 12.2 10.7 11.7C10.7 11.2 10.4 10.9 9.9 10.9C9.4 10.9 9.1 11.1 8.9 11.5L8.1 10.6ZM14.4 11.2L13.3 11.9L12.7 10.9L14.6 9.9H15.6V16.2H14.4V11.2Z" fill="#1A73E8"/></svg>`,
    razorpay: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.9 2.5L7.1 14.3L12.1 14.3L10.3 21.5L19.8 9.2L14.1 9.2L14.9 2.5Z" fill="#3395FF"/><path d="M4.2 21.5H9.1L12.5 11.4L6.8 11.4L4.2 21.5Z" fill="#072654"/></svg>`,
    "google-sheets": `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V7.5L14.5 2Z" fill="#0F9D58"/><path d="M14.5 2V7.5H20L14.5 2Z" fill="#87CEAC"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5 10.5H16.5V18.5H7.5V10.5ZM9 12V13.8H11.3V12H9ZM12.7 12V13.8H15V12H12.7ZM9 15.2V17H11.3V15.2H9ZM12.7 15.2V17H15V15.2H12.7Z" fill="#FFFFFF"/></svg>`,
    n8n: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 12H11.5C13.5 12 13.5 7.5 15.8 7.5H17.5M11.5 12C13.5 12 13.5 16.5 15.8 16.5H17.5" stroke="#EA4B71" stroke-width="2.1" stroke-linecap="round"/><circle cx="4.5" cy="12" r="2.3" fill="#EA4B71"/><circle cx="11.5" cy="12" r="2.1" fill="#EA4B71"/><circle cx="19.3" cy="7.5" r="2.3" fill="#EA4B71"/><circle cx="19.3" cy="16.5" r="2.3" fill="#EA4B71"/></svg>`,
    gmail: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 19.5H6.5V11.2L2 7.8V18C2 18.83 2.67 19.5 3.5 19.5Z" fill="#4285F4"/><path d="M17.5 19.5H20.5C21.33 19.5 22 18.83 22 18V7.8L17.5 11.2V19.5Z" fill="#34A853"/><path d="M17.5 5.5V11.2L22 7.8V6.2C22 4.35 19.89 3.3 18.4 4.4L17.5 5.5Z" fill="#FBBC04"/><path d="M6.5 11.2V5.5L12 9.6L17.5 5.5V11.2L12 15.3L6.5 11.2Z" fill="#EA4335"/><path d="M2 6.2V7.8L6.5 11.2V5.5L5.6 4.4C4.11 3.3 2 4.35 2 6.2Z" fill="#C5221F"/></svg>`,
    calendarIcon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
    chartIcon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
    mentionIcon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>`,
    briefcaseIcon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    cloudIcon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`
  };

  function wrapWords(text, prefix, pillWord = null) {
    return text
      .split(" ")
      .map((w, i) => {
        if (pillWord && w === pillWord) {
          return `<span class="word" data-w="${prefix}-${i}" style="background:var(--mention-bg); color:var(--mention-text); padding:2px 10px; border-radius:7px; font-weight:500;">${w}</span>`;
        }
        return `<span class="word" data-w="${prefix}-${i}">${w}</span>`;
      })
      .join(" ");
  }
  const cameraEl = document.getElementById("camera");

  const WORKFLOW_REEL_ITEMS = [
    {
      title: "Instant lead routing",
      sub: "When messaged on WhatsApp",
      icon: SVGS.mentionIcon,
      apps: ["whatsapp", "n8n", "gmail"],
    },
    {
      title: "Appointment reminders",
      sub: "2 hours before slot",
      icon: SVGS.calendarIcon,
      apps: ["whatsapp", "google-calendar"],
    },
    {
      title: "Weekly operations report",
      sub: "Weekly on Mon at 8:00 AM",
      icon: SVGS.chartIcon,
      apps: ["whatsapp", "google-sheets", "razorpay"],
    },
    {
      title: "Live schedule update",
      sub: "On WhatsApp booking",
      icon: SVGS.briefcaseIcon,
      apps: ["whatsapp", "google-calendar"],
    },
    {
      title: "Order & GST invoice sync",
      sub: "On Razorpay UPI payment",
      icon: SVGS.cloudIcon,
      apps: ["razorpay", "google-sheets", "whatsapp"],
    },
  ];

  const reelCardsHtml = WORKFLOW_REEL_ITEMS.map(
    (item, idx) => `
    <div id="reel-card-${idx}" style="position:absolute; left:80px; right:80px; height:96px; border-radius:20px; border:1.5px solid var(--border); background:var(--surface); padding:0 26px; display:flex; align-items:center; justify-content:space-between;">
      <div style="display:flex; align-items:center; gap:18px;">
        <div class="app-tile" style="width:54px; height:54px; border-radius:14px;">${item.icon}</div>
        <div>
          <p class="font-heading" style="font-size:22px; font-weight:500; color:var(--text);">${item.title}</p>
          <p style="font-size:17px; color:var(--text-muted); margin-top:3px;">${item.sub}</p>
        </div>
      </div>
      <div style="display:flex; gap:10px;">
        ${item.apps
          .map(
            (a) =>
              `<div class="app-tile" style="width:52px; height:52px; border-radius:14px; padding:11px;">${SVGS[a]}</div>`
          )
          .join("")}
      </div>
    </div>
  `
  ).join("");

  cameraEl.innerHTML = `
    <!-- SCENE 1: Macro Avatar Zoom -> Dolly Out 2-Turn Thread (CarePlus Dental) -->
    <div id="scene-1" class="scene-layer">
      <div style="width:920px; display:flex; flex-direction:column; gap:28px;">
        <div style="display:flex; align-items:flex-start; gap:18px;">
          <div style="position:relative; width:56px; height:56px; border-radius:15px; border:1px solid var(--border); background:var(--surface-2); display:flex; align-items:center; justify-content:center; font-weight:600; font-size:17px; flex-shrink:0;" class="font-heading">
            PN
            <span style="position:absolute; bottom:-4px; right:-4px; width:22px; height:22px; border-radius:7px; border:1px solid var(--border); background:var(--surface); padding:3px; display:flex;">${SVGS.whatsapp}</span>
          </div>
          <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
            <div style="display:flex; align-items:baseline; gap:11px;">
              <span class="font-heading" style="font-size:24px; font-weight:600; color:var(--text);">Priya Nair</span>
              <span style="font-size:17px; color:var(--text-muted);">10:14 AM</span>
            </div>
            <p style="font-size:24px; line-height:1.35; color:var(--text-muted); white-space:nowrap;">
              ${wrapWords("Need a dental check-up tomorrow evening.", "s1-a")}
            </p>
            <p style="font-size:24px; line-height:1.35; color:var(--text-muted); white-space:nowrap;">
              ${wrapWords("@careplus book 6:15 PM with Dr. Rao and send the link?", "s1-b", "@careplus")}
            </p>
          </div>
        </div>

        <div id="s1-reply" style="display:flex; align-items:flex-start; gap:18px;">
          <div style="width:56px; height:56px; border-radius:15px; border:1px solid var(--border); background:var(--surface); padding:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            ${SVGS.monogram}
          </div>
          <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
            <div style="display:flex; align-items:center; gap:11px;">
              <span class="font-heading" style="font-size:24px; font-weight:600; color:var(--text);">EliavaTech</span>
              <span class="agent-badge">AGENT</span>
              <span style="font-size:17px; color:var(--text-muted);">10:14 AM</span>
            </div>
            <p style="font-size:24px; line-height:1.35; color:var(--text-muted); white-space:nowrap;">
              ${wrapWords("On it. I'll reserve 6:15 PM with Dr. Rao and update your clinic schedule.", "s1-r")}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- SCENE 2: Vertical Workflow Slot-Machine Reel with Rim-Light Active Card -->
    <div id="scene-2" class="scene-layer">
      <div style="position:relative; width:960px; height:360px; display:flex; align-items:center; justify-content:center;">
        ${reelCardsHtml}
      </div>
    </div>
    <!-- SCENE 3: Macro Header Crop (# clinic-operations) -> Dolly Out Reports Snapshot -->
    <div id="scene-3" class="scene-layer">
      <div style="width:860px; border-radius:18px; border:1px solid var(--border); background:var(--surface); padding:22px 26px; display:flex; flex-direction:column; gap:16px;">
        <div style="display:flex; flex-direction:column; gap:12px; border-bottom:1px solid var(--border); padding-bottom:10px;">
          <div style="display:flex; align-items:baseline; justify-content:space-between;">
            <div style="display:flex; align-items:baseline; gap:10px;">
              <span class="font-heading" style="font-size:19px; font-weight:600;"># clinic-operations</span>
              <span style="font-size:13px; color:var(--text-muted);">Weekly reports and clinic insights</span>
            </div>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">CarePlus Dental</span>
          </div>
          <div style="display:flex; gap:18px; font-size:13px; color:var(--text-muted);">
            <span style="color:var(--text); font-weight:500; border-bottom:2px solid var(--text); padding-bottom:6px; margin-bottom:-11px;">Messages</span>
            <span>Reports</span>
            <span>Schedules</span>
            <span>Add view</span>
          </div>
        </div>

        <div id="s3-agent-row" style="display:flex; align-items:flex-start; gap:12px;">
          <div style="width:32px; height:32px; border-radius:8px; border:1px solid var(--border); background:var(--surface-2); padding:5px; display:flex; flex-shrink:0;">
            ${SVGS.monogram}
          </div>
          <div style="flex:1; display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="font-heading" style="font-size:15px; font-weight:600;">EliavaTech</span>
              <span class="agent-badge" style="font-size:10px; padding:1px 6px;">AGENT</span>
              <span style="font-size:12px; color:var(--text-muted);">8:00 AM</span>
            </div>
            <p style="font-size:15px; color:var(--text-muted);">
              Weekly analytics is ready. Confirmed visits are up 18% week over week.
            </p>

            <div id="s3-report-card" style="border-radius:14px; border:1px solid var(--border); background:var(--surface-2); padding:16px 20px; display:flex; flex-direction:column; gap:14px;">
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="width:16px; height:16px; display:flex;">${SVGS["google-sheets"]}</span>
                  <span class="font-heading" style="font-size:15px; font-weight:600;">Operations snapshot</span>
                </div>
                <span class="font-mono" style="font-size:11px; color:var(--text-muted);">Mon – Sat · Created by EliavaTech</span>
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px;">
                <div>
                  <p style="font-size:12px; color:var(--primary-text);">Confirmed visits</p>
                  <p id="s3-val-1" class="font-heading" style="font-size:26px; font-weight:600; margin-top:2px;">128</p>
                  <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">+18.0% vs. previous week</p>
                </div>
                <div>
                  <p style="font-size:12px; color:var(--text-muted);">UPI collections</p>
                  <p id="s3-val-2" class="font-heading" style="font-size:26px; font-weight:600; margin-top:2px;">₹1,84,500</p>
                  <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">+14.2% vs. previous week</p>
                </div>
                <div>
                  <p style="font-size:12px; color:var(--text-muted);">Attendance rate</p>
                  <p id="s3-val-3" class="font-heading" style="font-size:26px; font-weight:600; margin-top:2px;">98.4%</p>
                  <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">+4.5% vs. previous week</p>
                </div>
              </div>
              <svg viewBox="0 0 520 64" style="width:100%; height:64px; overflow:visible;">
                <defs>
                  <clipPath id="s3-clip"><rect id="s3-clip-rect" x="0" y="0" width="520" height="64"/></clipPath>
                </defs>
                <line x1="0" y1="12" x2="495" y2="12" stroke="var(--border)" stroke-width="1" stroke-opacity="0.55"/>
                <line x1="0" y1="32" x2="495" y2="32" stroke="var(--border)" stroke-width="1" stroke-opacity="0.55"/>
                <line x1="0" y1="52" x2="495" y2="52" stroke="var(--border)" stroke-width="1"/>
                <text x="502" y="15" fill="var(--text-muted)" font-size="9" class="font-mono">30</text>
                <text x="502" y="35" fill="var(--text-muted)" font-size="9" class="font-mono">15</text>
                <text x="502" y="52" fill="var(--text-muted)" font-size="9" class="font-mono">0</text>
                <path d="M0 42 L99 30 L198 34 L297 17 L396 22 L495 7 L495 52 L0 52 Z" fill="var(--primary)" fill-opacity="0.12" clip-path="url(#s3-clip)"/>
                <path d="M0 44 L99 36 L198 40 L297 26 L396 30 L495 17" fill="none" stroke="var(--text-muted)" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="4 4" clip-path="url(#s3-clip)"/>
                <path d="M0 42 L99 30 L198 34 L297 17 L396 22 L495 7" fill="none" stroke="var(--primary)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#s3-clip)"/>
                <circle cx="495" cy="7" r="3.5" fill="var(--primary)" clip-path="url(#s3-clip)"/>
                <text x="0" y="63" fill="var(--text-muted)" font-size="9" class="font-mono">Mon</text>
                <text x="99" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="9" class="font-mono">Tue</text>
                <text x="198" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="9" class="font-mono">Wed</text>
                <text x="297" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="9" class="font-mono">Thu</text>
                <text x="396" y="63" text-anchor="middle" fill="var(--text-muted)" font-size="9" class="font-mono">Fri</text>
                <text x="495" y="63" text-anchor="end" fill="var(--text-muted)" font-size="9" class="font-mono">Sat</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- SCENE 4: Full-Width Editorial Webpage Live Row Expansion (CarePlus Dental.) -->
    <div id="scene-4" class="scene-layer">
      <div style="width:940px; border-left:1px solid var(--border); padding-left:28px; display:flex; flex-direction:column; gap:14px;">
        <div>
          <p class="font-heading" style="font-size:66px; font-weight:500; line-height:1.04; letter-spacing:-0.03em; color:var(--text);">CarePlus Dental.</p>
          <p style="font-size:20px; color:var(--text-muted); margin-top:8px;">Book your visit online or on WhatsApp — slots update in real time.</p>
        </div>

        <div class="font-mono" style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid var(--border); border-bottom:1px solid var(--border); padding:9px 0; font-size:12px; letter-spacing:0.06em; color:var(--text-muted); margin-top:4px;">
          <span>BOOKED TODAY · <strong id="s4-count" style="color:var(--text);">16</strong></span>
          <span>TIME &amp; CHANNEL</span>
        </div>

        <div style="position:relative; height:215px;">
          <!-- Static Row 1 -->
          <div style="height:50px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border);">
            <div style="display:flex; align-items:baseline; gap:12px;">
              <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Dr. Menon · Root Canal Consultation</span>
              <span class="font-mono" style="font-size:11px; color:var(--gold);">NEW</span>
            </div>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">5:30 PM · CALENDAR</span>
          </div>

          <!-- Expanding 2-Row Rim-Lit Selection Box (matches frame-10.png in screen-capture.webm) -->
          <div id="s4-expand-box" style="overflow:hidden; height:0px; border:1.5px solid var(--rim-border); background:var(--rim-fill); margin:0 -12px; padding:0 12px;">
            <div style="height:52px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border);">
              <div style="display:flex; align-items:baseline; gap:12px;">
                <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Dr. Rao · Dental Check-up (Priya Nair)</span>
                <span class="font-mono" style="font-size:11px; color:var(--gold);">NEW</span>
              </div>
              <span class="font-mono" style="font-size:12px; color:var(--text-muted);">6:15 PM · WHATSAPP</span>
            </div>
            <div style="height:52px; display:flex; align-items:center; justify-content:space-between;">
              <div style="display:flex; align-items:baseline; gap:12px;">
                <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Dr. Rao · Orthodontic Review (Aarav M.)</span>
                <span class="font-mono" style="font-size:11px; color:var(--gold);">NEW</span>
              </div>
              <span class="font-mono" style="font-size:12px; color:var(--text-muted);">6:45 PM · WHATSAPP</span>
            </div>
          </div>

          <!-- Lower rows pushed down as expand-box opens (no bottom horizontal line on last row) -->
          <div style="height:50px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border); opacity:0.65;">
            <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Dr. Menon · Scaling &amp; Polishing (Ananya K.)</span>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">5:00 PM · WHATSAPP</span>
          </div>
          <div style="height:50px; display:flex; align-items:center; justify-content:space-between; opacity:0.4;">
            <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Dr. Rao · Pediatric Dental Check</span>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">4:15 PM · WALK-IN</span>
          </div>
        </div>
      </div>
    </div>
    <!-- SCENE 5: Macro Avatar Zoom -> Dolly Out 2-Turn Thread (Indigo Handlooms) -->
    <div id="scene-5" class="scene-layer">
      <div style="width:920px; display:flex; flex-direction:column; gap:28px;">
        <div style="display:flex; align-items:flex-start; gap:18px;">
          <div style="position:relative; width:56px; height:56px; border-radius:15px; border:1px solid var(--border); background:var(--surface-2); display:flex; align-items:center; justify-content:center; font-weight:600; font-size:17px; flex-shrink:0;" class="font-heading">
            AM
            <span style="position:absolute; bottom:-4px; right:-4px; width:22px; height:22px; border-radius:7px; border:1px solid var(--border); background:var(--surface); padding:3px; display:flex;">${SVGS.razorpay}</span>
          </div>
          <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
            <div style="display:flex; align-items:baseline; gap:11px;">
              <span class="font-heading" style="font-size:24px; font-weight:600; color:var(--text);">Arjun Mehta</span>
              <span style="font-size:17px; color:var(--text-muted);">4:18 PM</span>
            </div>
            <p style="font-size:24px; line-height:1.35; color:var(--text-muted); white-space:nowrap;">
              ${wrapWords("Paid ₹3,498 via UPI for two Handloom Cotton Kurtas.", "s5-a")}
            </p>
            <p style="font-size:24px; line-height:1.35; color:var(--text-muted); white-space:nowrap;">
              ${wrapWords("@indigostore generate the GST invoice and update stock?", "s5-b", "@indigostore")}
            </p>
          </div>
        </div>

        <div id="s5-reply" style="display:flex; align-items:flex-start; gap:18px;">
          <div style="width:56px; height:56px; border-radius:15px; border:1px solid var(--border); background:var(--surface); padding:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            ${SVGS.monogram}
          </div>
          <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
            <div style="display:flex; align-items:center; gap:11px;">
              <span class="font-heading" style="font-size:24px; font-weight:600; color:var(--text);">EliavaTech</span>
              <span class="agent-badge">AGENT</span>
              <span style="font-size:17px; color:var(--text-muted);">4:18 PM</span>
            </div>
            <p style="font-size:24px; line-height:1.35; color:var(--text-muted); white-space:nowrap;">
              ${wrapWords("On it. Verified ₹3,498 on Razorpay and sent GST invoice #INV-2044.", "s5-r")}
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- SCENE 6: Full-Width Editorial Webpage Live Row Expansion (Indigo Handlooms.) -->
    <div id="scene-6" class="scene-layer">
      <div style="width:940px; border-left:1px solid var(--border); padding-left:28px; display:flex; flex-direction:column; gap:14px;">
        <div>
          <p class="font-heading" style="font-size:66px; font-weight:500; line-height:1.04; letter-spacing:-0.03em; color:var(--text);">Indigo Handlooms.</p>
          <p style="font-size:20px; color:var(--text-muted); margin-top:8px;">Razorpay UPI orders, GST invoices, and inventory synced in real time.</p>
        </div>

        <div class="font-mono" style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid var(--border); border-bottom:1px solid var(--border); padding:9px 0; font-size:12px; letter-spacing:0.06em; color:var(--text-muted); margin-top:4px;">
          <span>ORDERS TODAY · <strong id="s6-count" style="color:var(--text);">40</strong></span>
          <span>AMOUNT &amp; STATUS</span>
        </div>

        <div style="position:relative; height:215px;">
          <div style="height:50px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border);">
            <div style="display:flex; align-items:baseline; gap:12px;">
              <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Order #1083 · Brass Corporate Gift Box</span>
              <span class="font-mono" style="font-size:11px; color:var(--gold);">DISPATCHED</span>
            </div>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">₹12,400 · RAZORPAY</span>
          </div>

          <div id="s6-expand-box" style="overflow:hidden; height:0px; border:1.5px solid var(--rim-border); background:var(--rim-fill); margin:0 -12px; padding:0 12px;">
            <div style="height:52px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border);">
              <div style="display:flex; align-items:baseline; gap:12px;">
                <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Order #1084 · Handloom Cotton Kurta x2 (Arjun M.)</span>
                <span class="font-mono" style="font-size:11px; color:var(--gold);">NEW</span>
              </div>
              <span class="font-mono" style="font-size:12px; color:var(--text-muted);">₹3,498 · UPI PAID</span>
            </div>
            <div style="height:52px; display:flex; align-items:center; justify-content:space-between;">
              <div style="display:flex; align-items:baseline; gap:12px;">
                <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Invoice #INV-2044 · CGST ₹83 + SGST ₹83</span>
                <span class="font-mono" style="font-size:11px; color:var(--gold);">NEW</span>
              </div>
              <span class="font-mono" style="font-size:12px; color:var(--text-muted);">WHATSAPP PDF SENT</span>
            </div>
          </div>

          <div style="height:50px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border); opacity:0.65;">
            <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Order #1082 · Chanderi Silk Dupatta (Meera R.)</span>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">₹4,850 · UPI PAID</span>
          </div>
          <div style="height:50px; display:flex; align-items:center; justify-content:space-between; opacity:0.4;">
            <span class="font-heading" style="font-size:19px; font-weight:500; color:var(--text);">Order #1081 · Organic Indigo Stole</span>
            <span class="font-mono" style="font-size:12px; color:var(--text-muted);">₹2,190 · DELIVERED</span>
          </div>
        </div>
      </div>
    </div>
  `;
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const prog = (t, t0, t1) => clamp((t - t0) / (t1 - t0 || 1), 0, 1);
  const easeOut = (k) => 1 - Math.pow(1 - clamp(k), 3);
  const easeInOut = (k) => {
    const x = clamp(k);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const lerp = (a, b, k) => a + (b - a) * k;

  function track(keys, t, easeFn = easeInOut) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1] = keys[i];
      const [t0, v0] = keys[i - 1];
      if (t <= t1) {
        const k = easeFn(clamp((t - t0) / (t1 - t0 || 1)));
        return Array.isArray(v0)
          ? v0.map((v, j) => v + (v1[j] - v) * k)
          : v0 + (v1 - v0) * k;
      }
    }
    return keys[keys.length - 1][1];
  }

  const CAMERA_2D_KEYS = [
    // Beat 1: Scene 1 Macro Avatar Zoom -> Dolly Out (balanced 1.1x rest scale, single-line text)
    [0.0, [220, 92, 1.78]],
    [0.55, [155, 82, 1.62]],
    [1.15, [50, 38, 1.32]],
    [1.75, [0, 0, 1.1]],
    [3.0, [0, 0, 1.1]],
    // Beat 2: Scene 2 Workflow Reel
    [3.15, [0, 0, 1.12]],
    [4.4, [0, 0, 1.16]],
    [5.05, [0, 0, 1.12]],
    // Beat 3: Scene 3 Macro Header Crop (# clinic-operations) -> Dolly Out to Report
    [5.15, [235, 132, 1.74]],
    [5.75, [195, 110, 1.58]],
    [6.65, [0, 0, 1.1]],
    [8.1, [0, 0, 1.1]],
    // Beat 4: Scene 2 Workflow Reel
    [8.25, [0, 0, 1.12]],
    [9.4, [0, 0, 1.16]],
    [9.95, [0, 0, 1.12]],
    // Beat 5: Scene 4 Full-Width Website Row Expansion (CarePlus Dental.)
    [10.05, [0, 0, 1.08]],
    [12.9, [0, 0, 1.08]],
    // Beat 6: Scene 5 Macro Avatar Zoom -> Dolly Out (Arjun Mehta)
    [13.05, [220, 92, 1.76]],
    [13.6, [150, 78, 1.58]],
    [14.35, [0, 0, 1.1]],
    [15.7, [0, 0, 1.1]],
    // Beat 7: Scene 2 Workflow Reel
    [15.85, [0, 0, 1.12]],
    [16.85, [0, 0, 1.16]],
    [17.35, [0, 0, 1.12]],
    // Beat 8: Scene 6 Full-Width Website Row Expansion (Indigo Handlooms.)
    [17.45, [0, 0, 1.08]],
    [19.65, [0, 0, 1.08]],
    [20.0, [220, 92, 1.78]],
  ];

  function animateWordGroup(prefix, _count, t, startT, stepDt = 0.04) {
    const nodes = document.querySelectorAll(`[data-w^="${prefix}-"]`);
    nodes.forEach((el, i) => {
      const k = easeOut(prog(t, startT + i * stepDt, startT + i * stepDt + 0.18));
      el.style.opacity = k.toFixed(3);
      el.style.transform = `translateY(${((1 - k) * 6).toFixed(2)}px)`;
    });
  }

  function updateReel(centerIndexFloat, rimIntensity) {
    const slotSpacing = 112;
    for (let i = 0; i < 5; i++) {
      const card = document.getElementById(`reel-card-${i}`);
      // Shortest wrapped distance in 5-card ring
      let diff = i - centerIndexFloat;
      while (diff > 2.5) diff -= 5;
      while (diff < -2.5) diff += 5;

      const y = diff * slotSpacing;
      const dist = Math.abs(diff);
      const isCenter = dist < 0.35;
      const op = clamp(1 - dist * 0.62, 0, 1);
      const sc = lerp(0.94, 1.0, clamp(1 - dist * 0.5, 0, 1));
      card.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      card.style.opacity = op.toFixed(3);

      if (isCenter && rimIntensity > 0.05) {
        card.style.borderColor = "var(--rim-border)";
        card.style.boxShadow = `0 0 ${(26 * rimIntensity).toFixed(1)}px -4px rgba(106, 90, 249, ${(0.42 * rimIntensity).toFixed(2)}), inset 0 0 20px var(--rim-fill)`;
      } else {
        card.style.borderColor = "var(--border)";
        card.style.boxShadow = "none";
      }
    }
  }

  function setSceneEnvelope(id, t, w0, w1, isFirst = false, isLast = false) {
    const el = document.getElementById(id);
    if (!el) return;
    if (t < w0 || t > w1) {
      el.style.opacity = "0";
      return;
    }
    const enterK = isFirst && t < 0.25 ? easeOut(prog(t, 0.0, 0.22)) : easeOut(prog(t, w0, w0 + 0.18));
    const exitK = isLast ? 1 - easeInOut(prog(t, 19.65, 19.98)) : 1 - easeInOut(prog(t, w1 - 0.18, w1));
    const vis = clamp(Math.min(enterK, exitK));
    el.style.opacity = vis.toFixed(3);
  }

  function updateStage(rawTime) {
    const t = ((rawTime % 20) + 20) % 20;

    // 1. Flat 2D Orthographic Macro-Zoom & Pan Camera (matching screen-capture.webm)
    const [tx, ty, sc] = track(CAMERA_2D_KEYS, t);
    cameraEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;

    // 2. Scene visibility envelopes
    setSceneEnvelope("scene-1", t, 0.0, 3.12, true, false);
    setSceneEnvelope("scene-3", t, 5.1, 8.22);
    setSceneEnvelope("scene-4", t, 10.0, 13.02);
    setSceneEnvelope("scene-5", t, 13.0, 15.82);
    setSceneEnvelope("scene-6", t, 17.4, 20.0, false, true);

    // Scene 2 (Workflow Slot-Machine Reel) appears in 3 interstitial beats: [3.05..5.15], [8.15..10.05], [15.75..17.45]
    const s2El = document.getElementById("scene-2");
    let s2Vis = 0;
    if (t >= 3.05 && t <= 5.15) {
      s2Vis = Math.min(easeOut(prog(t, 3.05, 3.22)), 1 - easeInOut(prog(t, 4.98, 5.15)));
      const spin = lerp(0.1, 2.0, easeInOut(prog(t, 3.15, 4.1)));
      const rim = easeOut(prog(t, 4.0, 4.35));
      updateReel(spin, rim);
    } else if (t >= 8.15 && t <= 10.05) {
      s2Vis = Math.min(easeOut(prog(t, 8.15, 8.32)), 1 - easeInOut(prog(t, 9.88, 10.05)));
      const spin = lerp(1.4, 3.0, easeInOut(prog(t, 8.22, 9.1)));
      const rim = easeOut(prog(t, 9.0, 9.35));
      updateReel(spin, rim);
    } else if (t >= 15.75 && t <= 17.45) {
      s2Vis = Math.min(easeOut(prog(t, 15.75, 15.92)), 1 - easeInOut(prog(t, 17.28, 17.45)));
      const spin = lerp(2.4, 4.0, easeInOut(prog(t, 15.82, 16.65)));
      const rim = easeOut(prog(t, 16.55, 16.9));
      updateReel(spin, rim);
    }
    s2El.style.opacity = clamp(s2Vis).toFixed(3);

    // 3. Beat 1: Scene 1 Macro Avatar Zoom -> Dolly Out 2-Turn Thread (0.0 - 3.12s)
    if (t <= 3.15) {
      animateWordGroup("s1-a", 6, t, 0.08, 0.075);
      animateWordGroup("s1-b", 10, t, 0.58, 0.058);
      const repK = easeOut(prog(t, 1.48, 1.72));
      const repEl = document.getElementById("s1-reply");
      repEl.style.opacity = repK.toFixed(3);
      repEl.style.transform = `translateY(${((1 - repK) * 12).toFixed(2)}px)`;
      animateWordGroup("s1-r", 14, t, 1.56, 0.048);
    }

    // 4. Beat 3: Scene 3 Macro Header Crop (# clinic-operations) -> Dolly Out Reports Snapshot (5.1 - 8.22s)
    if (t >= 5.05 && t <= 8.25) {
      const lt = Math.max(0, t - 5.15);
      const agK = easeOut(prog(lt, 0.25, 0.55));
      const agRow = document.getElementById("s3-agent-row");
      agRow.style.opacity = agK.toFixed(3);
      const cardK = easeOut(prog(lt, 0.55, 0.95));
      const cardEl = document.getElementById("s3-report-card");
      cardEl.style.opacity = cardK.toFixed(3);
      cardEl.style.transform = `translateY(${((1 - cardK) * 14).toFixed(2)}px)`;
      const countK = easeOut(prog(lt, 0.7, 1.7));
      document.getElementById("s3-val-1").textContent = String(Math.round(128 * countK));
      document.getElementById("s3-val-2").textContent = "₹" + Math.round(184500 * countK).toLocaleString("en-IN");
      document.getElementById("s3-val-3").textContent = (98.4 * countK).toFixed(1) + "%";
      const chartK = easeInOut(prog(lt, 0.85, 2.15));
      document.getElementById("s3-clip-rect").setAttribute("width", (520 * chartK).toFixed(1));
    }

    // 5. Beat 5: Scene 4 Full-Width Editorial Webpage Live Row Expansion (10.0 - 13.02s)
    if (t >= 9.95 && t <= 13.05) {
      const lt = Math.max(0, t - 10.05);
      const expK = easeInOut(prog(lt, 0.45, 1.05));
      const box = document.getElementById("s4-expand-box");
      box.style.height = `${(104 * expK).toFixed(1)}px`;
      box.style.opacity = clamp(expK * 1.3).toFixed(3);
      document.getElementById("s4-count").textContent = lt < 0.6 ? "16" : lt < 0.85 ? "17" : "18";
    }

    // 6. Beat 6: Scene 5 Macro Avatar Zoom -> Dolly Out (Arjun Mehta, 13.0 - 15.82s)
    if (t >= 12.95 && t <= 15.85) {
      const lt = Math.max(0, t - 13.05);
      animateWordGroup("s5-a", 8, lt, 0.08, 0.065);
      animateWordGroup("s5-b", 8, lt, 0.62, 0.058);
      const repK = easeOut(prog(lt, 1.25, 1.5));
      const repEl = document.getElementById("s5-reply");
      repEl.style.opacity = repK.toFixed(3);
      repEl.style.transform = `translateY(${((1 - repK) * 12).toFixed(2)}px)`;
      animateWordGroup("s5-r", 15, lt, 1.32, 0.045);
    }

    // 7. Beat 8: Scene 6 Full-Width Webpage Live Row Expansion (Indigo Handlooms., 17.4 - 20.0s)
    if (t >= 17.35) {
      const lt = Math.max(0, t - 17.45);
      const expK = easeInOut(prog(lt, 0.4, 0.98));
      const box = document.getElementById("s6-expand-box");
      box.style.height = `${(104 * expK).toFixed(1)}px`;
      box.style.opacity = clamp(expK * 1.3).toFixed(3);
      document.getElementById("s6-count").textContent = lt < 0.55 ? "40" : lt < 0.8 ? "41" : "42";
    }
  }

  window.__setTime = updateStage;
  window.__lt = 0;
  window.__start = () => updateStage(0);
  window.__tick = (dt) => {
    window.__lt = (window.__lt + dt) % 20;
    updateStage(window.__lt);
  };

  updateStage(1.9);

  if (location.search.includes("live")) {
    const t0 = performance.now();
    const loop = (now) => {
      updateStage(((now - t0) / 1000) % 20);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
})();
