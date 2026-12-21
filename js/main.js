(() => {
"use strict";

const C = window.SITE_CONFIG;
const R = window.PUBLIC_RECORDS;

const $ = id => document.getElementById(id);

let lang = C.defaultLang || "en";

try {
    const saved = localStorage.getItem("gpkg_site_lang");
    if (saved === "te" || saved === "en") lang = saved;
} catch {}

const t = (en,te) => lang === "te" && te ? te : en;

const field = (r,key) =>
    t(r[key+"En"],r[key+"Te"]) || "";

const create = (tag,text,cls) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    if (cls) e.className = cls;
    return e;
};

const originalTexts = Array.from(
    document.querySelectorAll("[data-te]")
);

originalTexts.forEach(e => {
    e.dataset.en = e.textContent.trim();
});

const values = [
[
"Transparency","à°ªà°¾à°°à°¦à°°à±à°¶à°•à°¤",
"Clear communication about ideas, actions and their current status.",
"à°†à°²à±‹à°šà°¨à°²à±, à°šà°°à±à°¯à°²à± à°®à°°à°¿à°¯à± à°µà°¾à°Ÿà°¿ à°¸à±à°¥à°¿à°¤à°¿à°ªà±ˆ à°¸à±à°ªà°·à±à°Ÿà°®à±ˆà°¨ à°¸à°®à°¾à°šà°¾à°°à°‚."
],
[
"Systems Thinking","à°µà±à°¯à°µà°¸à±à°¥à°¾à°—à°¤ à°†à°²à±‹à°šà°¨",
"Understanding root causes before recommending practical solutions.",
"à°†à°šà°°à°£à°¾à°¤à±à°®à°• à°ªà°°à°¿à°·à±à°•à°¾à°°à°¾à°² à°•à±‹à°¸à°‚ à°¸à°®à°¸à±à°¯à°² à°®à±‚à°² à°•à°¾à°°à°£à°¾à°²à°¨à± à°…à°°à±à°¥à°‚ à°šà±‡à°¸à±à°•à±‹à°µà°¡à°‚."
],
[
"Community Participation","à°ªà±à°°à°œà°² à°­à°¾à°—à°¸à±à°µà°¾à°®à±à°¯à°‚",
"Listening to local perspectives and encouraging constructive discussion.",
"à°¸à±à°¥à°¾à°¨à°¿à°• à°…à°­à°¿à°ªà±à°°à°¾à°¯à°¾à°²à°¨à± à°µà°¿à°¨à°¿ à°¨à°¿à°°à±à°®à°¾à°£à°¾à°¤à±à°®à°• à°šà°°à±à°šà°²à°¨à± à°ªà±à°°à±‹à°¤à±à°¸à°¹à°¿à°‚à°šà°¡à°‚."
],
[
"Responsible Innovation","à°¬à°¾à°§à±à°¯à°¤à°¾à°¯à±à°¤à°®à±ˆà°¨ à°†à°µà°¿à°·à±à°•à°°à°£",
"Exploring technology that respects privacy and human judgement.",
"à°—à±‹à°ªà±à°¯à°¤ à°®à°°à°¿à°¯à± à°®à°¾à°¨à°µ à°¨à°¿à°°à±à°£à°¯à°¾à°²à°•à± à°ªà±à°°à°¾à°§à°¾à°¨à±à°¯à°®à°¿à°šà±à°šà±‡ à°¸à°¾à°‚à°•à±‡à°¤à°¿à°•à°¤."
]
];

const career = [
[
"Enterprise Systems","à°Žà°‚à°Ÿà°°à±â€Œà°ªà±à°°à±ˆà°œà± à°¸à°¿à°¸à±à°Ÿà°®à±à°¸à±",
"Professional experience with AIX, Linux, Windows and enterprise infrastructure operations.",
"AIX, Linux, Windows à°®à°°à°¿à°¯à± à°®à±Œà°²à°¿à°• à°¸à°¦à±à°ªà°¾à°¯à°¾à°² à°¨à°¿à°°à±à°µà°¹à°£à°²à±‹ à°…à°¨à±à°­à°µà°‚."
],
[
"Cloud, Reliability & Automation","à°•à±à°²à±Œà°¡à± à°®à°°à°¿à°¯à± à°†à°Ÿà±‹à°®à±‡à°·à°¨à±",
"Experience across cloud infrastructure, reliability engineering, automation and AIOps.",
"à°•à±à°²à±Œà°¡à±, à°µà°¿à°¶à±à°µà°¸à°¨à±€à°¯à°¤ à°‡à°‚à°œà°¨à±€à°°à°¿à°‚à°—à±, à°†à°Ÿà±‹à°®à±‡à°·à°¨à± à°®à°°à°¿à°¯à± AIOpsà°²à±‹ à°…à°¨à±à°­à°µà°‚."
],
[
"AI & Digital Transformation","à°•à±ƒà°¤à±à°°à°¿à°® à°®à±‡à°§à°¸à±à°¸à± à°®à°°à°¿à°¯à± à°¡à°¿à°œà°¿à°Ÿà°²à± à°®à°¾à°°à±à°ªà±",
"An interest in the responsible application of AI and technology-driven governance.",
"à°¬à°¾à°§à±à°¯à°¤à°¾à°¯à±à°¤à°®à±ˆà°¨ AI à°µà°¿à°¨à°¿à°¯à±‹à°—à°‚ à°®à°°à°¿à°¯à± à°¸à°¾à°‚à°•à±‡à°¤à°¿à°• à°†à°§à°¾à°°à°¿à°¤ à°ªà°¾à°²à°¨à°ªà±ˆ à°†à°¸à°•à±à°¤à°¿."
]
];

const expertise = [
["AIX & Linux","AIX à°®à°°à°¿à°¯à± Linux",
"Enterprise operating systems.","à°Žà°‚à°Ÿà°°à±â€Œà°ªà±à°°à±ˆà°œà± à°†à°ªà°°à±‡à°Ÿà°¿à°‚à°—à± à°¸à°¿à°¸à±à°Ÿà°®à±à°¸à±."],

["Windows","Windows",
"Enterprise infrastructure operations.","à°®à±Œà°²à°¿à°• à°¸à°¦à±à°ªà°¾à°¯à°¾à°² à°¨à°¿à°°à±à°µà°¹à°£."],

["Cloud Infrastructure","à°•à±à°²à±Œà°¡à± à°®à±Œà°²à°¿à°• à°¸à°¦à±à°ªà°¾à°¯à°¾à°²à±",
"Cloud technology and operations.","à°•à±à°²à±Œà°¡à± à°¸à°¾à°‚à°•à±‡à°¤à°¿à°•à°¤ à°®à°°à°¿à°¯à± à°¨à°¿à°°à±à°µà°¹à°£."],

["Site Reliability Engineering","à°¸à±ˆà°Ÿà± à°°à°¿à°²à°¯à°¬à°¿à°²à°¿à°Ÿà±€ à°‡à°‚à°œà°¨à±€à°°à°¿à°‚à°—à±",
"Service reliability and availability.","à°¸à±‡à°µà°² à°µà°¿à°¶à±à°µà°¸à°¨à±€à°¯à°¤ à°®à°°à°¿à°¯à± à°²à°­à±à°¯à°¤."],

["Automation","à°†à°Ÿà±‹à°®à±‡à°·à°¨à±",
"Reducing repetitive operational work.","à°ªà±à°¨à°°à°¾à°µà±ƒà°¤ à°ªà°¨à±à°²à°¨à± à°¤à°—à±à°—à°¿à°‚à°šà°¡à°‚."],

["AIOps","AIOps",
"Intelligent IT operations and monitoring.","à°¤à±†à°²à°¿à°µà±ˆà°¨ à°à°Ÿà±€ à°¨à°¿à°°à±à°µà°¹à°£ à°®à°°à°¿à°¯à± à°ªà°°à±à°¯à°µà±‡à°•à±à°·à°£."]
];

const priorities = [
[
"Village Development","à°—à±à°°à°¾à°®à±€à°£ à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿",
"Explore local plans for drinking water, drainage, roads and shared spaces.",
"à°¤à°¾à°—à±à°¨à±€à°°à±, à°¡à±à°°à±ˆà°¨à±‡à°œà±€, à°°à°¹à°¦à°¾à°°à±à°²à± à°®à°°à°¿à°¯à± à°ªà±à°°à°œà°¾ à°¸à±à°¥à°²à°¾à°² à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿à°•à°¿ à°ªà±à°°à°£à°¾à°³à°¿à°•à°²à±."
],
[
"Municipal Infrastructure","à°®à±à°¨à±à°¸à°¿à°ªà°²à± à°®à±Œà°²à°¿à°• à°¸à°¦à±à°ªà°¾à°¯à°¾à°²à±",
"Encourage systematic documentation of road, drainage and streetlight needs.",
"à°°à±‹à°¡à±à°²à±, à°¡à±à°°à±ˆà°¨à±‡à°œà±€ à°®à°°à°¿à°¯à± à°µà±€à°§à°¿ à°¦à±€à°ªà°¾à°² à°…à°µà°¸à°°à°¾à°²à°¨à± à°•à±à°°à°®à°¬à°¦à±à°§à°‚à°—à°¾ à°¨à°®à±‹à°¦à± à°šà±‡à°¯à°¡à°‚."
],
[
"Education","à°µà°¿à°¦à±à°¯",
"Explore digital learning, career guidance and better facilities for government schools.",
"à°ªà±à°°à°­à±à°¤à±à°µ à°ªà°¾à° à°¶à°¾à°²à°²à±à°²à±‹ à°¡à°¿à°œà°¿à°Ÿà°²à± à°µà°¿à°¦à±à°¯, à°•à±†à°°à±€à°°à± à°®à°¾à°°à±à°—à°¦à°°à±à°¶à°¨à°‚ à°®à°°à°¿à°¯à± à°®à±†à°°à±à°—à±ˆà°¨ à°¸à°¦à±à°ªà°¾à°¯à°¾à°²à±."
],
[
"Healthcare","à°µà±ˆà°¦à±à°¯à°‚",
"Promote awareness of accessible healthcare and reliable health information.",
"à°…à°‚à°¦à±à°¬à°¾à°Ÿà±à°²à±‹ à°‰à°¨à±à°¨ à°µà±ˆà°¦à±à°¯ à°¸à±‡à°µà°²à± à°®à°°à°¿à°¯à± à°µà°¿à°¶à±à°µà°¸à°¨à±€à°¯ à°†à°°à±‹à°—à±à°¯ à°¸à°®à°¾à°šà°¾à°°à°‚à°ªà±ˆ à°…à°µà°—à°¾à°¹à°¨."
],
[
"Youth Empowerment","à°¯à±à°µà°¤ à°¸à°¾à°§à°¿à°•à°¾à°°à°¤",
"Consider mentorship, digital literacy and employment-readiness programmes.",
"à°®à°¾à°°à±à°—à°¦à°°à±à°¶à°¨à°‚, à°¡à°¿à°œà°¿à°Ÿà°²à± à°…à°•à±à°·à°°à°¾à°¸à±à°¯à°¤ à°®à°°à°¿à°¯à± à°‰à°ªà°¾à°§à°¿ à°¨à±ˆà°ªà±à°£à±à°¯à°¾à°² à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿."
],
[
"Farmers' Welfare","à°°à±ˆà°¤à±à°² à°¸à°‚à°•à±à°·à±‡à°®à°‚",
"Explore access to trusted agricultural information and official support resources.",
"à°µà°¿à°¶à±à°µà°¸à°¨à±€à°¯ à°µà±à°¯à°µà°¸à°¾à°¯ à°¸à°®à°¾à°šà°¾à°°à°‚ à°®à°°à°¿à°¯à± à°…à°§à°¿à°•à°¾à°°à°¿à°• à°¸à°¹à°¾à°¯ à°µà°¨à°°à±à°²à°ªà±ˆ à°…à°µà°—à°¾à°¹à°¨."
],
[
"Public Health & Sanitation","à°ªà±à°°à°œà°¾à°°à±‹à°—à±à°¯à°‚ à°®à°°à°¿à°¯à± à°ªà°¾à°°à°¿à°¶à±à°§à±à°¯à°‚",
"Encourage waste segregation, cleaner public spaces and sanitation awareness.",
"à°µà±à°¯à°°à±à°¥à°¾à°² à°µà±‡à°°à± à°šà±‡à°¯à°¡à°‚, à°ªà°°à°¿à°¶à±à°­à±à°°à°¤ à°®à°°à°¿à°¯à± à°ªà°¾à°°à°¿à°¶à±à°§à±à°¯à°‚à°ªà±ˆ à°…à°µà°—à°¾à°¹à°¨."
],
[
"Cultural Heritage","à°¸à°¾à°‚à°¸à±à°•à±ƒà°¤à°¿à°• à°µà°¾à°°à°¸à°¤à±à°µà°‚",
"Encourage documentation and appreciation of Telangana's history and traditions.",
"à°¤à±†à°²à°‚à°—à°¾à°£ à°šà°°à°¿à°¤à±à°° à°®à°°à°¿à°¯à± à°¸à°‚à°ªà±à°°à°¦à°¾à°¯à°¾à°² à°ªà°°à°¿à°°à°•à±à°·à°£à°•à± à°ªà±à°°à±‹à°¤à±à°¸à°¾à°¹à°‚."
],
[
"Digital Governance","à°¡à°¿à°œà°¿à°Ÿà°²à± à°ªà°¾à°²à°¨",
"Explore simpler access to public information and transparent service tracking.",
"à°ªà±à°°à°œà°¾ à°¸à°®à°¾à°šà°¾à°°à°‚ à°¸à±à°²à°­à°‚à°—à°¾ à°ªà±Šà°‚à°¦à°¡à°‚ à°®à°°à°¿à°¯à± à°¸à±‡à°µà°² à°ªà±à°°à±‹à°—à°¤à°¿à°¨à°¿ à°ªà°¾à°°à°¦à°°à±à°¶à°•à°‚à°—à°¾ à°¤à±†à°²à±à°¸à±à°•à±‹à°µà°¡à°‚."
]
];

const ai = [
[
"AI-Assisted Grievance Management","AI à°†à°§à°¾à°°à°¿à°¤ à°«à°¿à°°à±à°¯à°¾à°¦à±à°² à°¨à°¿à°°à±à°µà°¹à°£",
"AI could help classify concerns, while responsible people review decisions.",
"à°«à°¿à°°à±à°¯à°¾à°¦à±à°² à°µà°°à±à°—à±€à°•à°°à°£à°•à± AI à°¸à°¹à°¾à°¯à°‚ à°šà±‡à°¯à°µà°šà±à°šà±. à°¨à°¿à°°à±à°£à°¯à°¾à°²à°¨à± à°®à°¨à±à°·à±à°²à±‡ à°¸à°®à±€à°•à±à°·à°¿à°‚à°šà°¾à°²à°¿."
],
[
"Public Service Monitoring","à°ªà±à°°à°œà°¾ à°¸à±‡à°µà°² à°ªà°°à±à°¯à°µà±‡à°•à±à°·à°£",
"Explore accessible dashboards for service requests and progress updates.",
"à°ªà±à°°à°œà°¾ à°¸à±‡à°µà°² à°…à°­à±à°¯à°°à±à°¥à°¨à°²à± à°®à°°à°¿à°¯à± à°ªà±à°°à±‹à°—à°¤à°¿ à°µà°¿à°µà°°à°¾à°²à°•à± à°¡à±à°¯à°¾à°·à±â€Œà°¬à±‹à°°à±à°¡à±à°²à±."
],
[
"Transparent Project Tracking","à°ªà°¾à°°à°¦à°°à±à°¶à°• à°ªà±à°°à°¾à°œà±†à°•à±à°Ÿà± à°ªà°°à±à°¯à°µà±‡à°•à±à°·à°£",
"Consider publishing approved milestones and progress information.",
"à°†à°®à±‹à°¦à°¿à°‚à°šà°¿à°¨ à°ªà±à°°à°¾à°œà±†à°•à±à°Ÿà±à°² à°ªà±à°°à±‹à°—à°¤à°¿ à°µà°¿à°µà°°à°¾à°²à°¨à± à°ªà±à°°à°œà°²à°•à± à°…à°‚à°¦à°¿à°‚à°šà°¡à°‚."
],
[
"Smart Sanitation","à°¸à±à°®à°¾à°°à±à°Ÿà± à°ªà°¾à°°à°¿à°¶à±à°§à±à°¯à°‚",
"Explore data-informed waste collection schedules and service feedback.",
"à°¸à°®à°¾à°šà°¾à°° à°†à°§à°¾à°°à°¿à°¤ à°šà±†à°¤à±à°¤ à°¸à±‡à°•à°°à°£ à°ªà±à°°à°£à°¾à°³à°¿à°•à°²à± à°®à°°à°¿à°¯à± à°ªà±à°°à°œà°² à°…à°­à°¿à°ªà±à°°à°¾à°¯à°¾à°²à±."
],
[
"Data-Driven Infrastructure","à°¸à°®à°¾à°šà°¾à°° à°†à°§à°¾à°°à°¿à°¤ à°®à±Œà°²à°¿à°• à°¸à°¦à±à°ªà°¾à°¯à°¾à°²à±",
"Use aggregated information to help identify recurring local infrastructure needs.",
"à°¸à±à°¥à°¾à°¨à°¿à°• à°®à±Œà°²à°¿à°• à°¸à°¦à±à°ªà°¾à°¯à°¾à°² à°…à°µà°¸à°°à°¾à°²à°¨à± à°—à±à°°à±à°¤à°¿à°‚à°šà°¡à°¾à°¨à°¿à°•à°¿ à°¸à°®à°—à±à°° à°¸à°®à°¾à°šà°¾à°°à°‚."
],
[
"Digital Skills for Youth","à°¯à±à°µà°¤à°•à± à°¡à°¿à°œà°¿à°Ÿà°²à± à°¨à±ˆà°ªà±à°£à±à°¯à°¾à°²à±",
"Encourage practical education in technology, AI and digital responsibility.",
"à°¸à°¾à°‚à°•à±‡à°¤à°¿à°•à°¤, AI à°®à°°à°¿à°¯à± à°¡à°¿à°œà°¿à°Ÿà°²à± à°¬à°¾à°§à±à°¯à°¤à°ªà±ˆ à°†à°šà°°à°£à°¾à°¤à±à°®à°• à°¶à°¿à°•à±à°·à°£."
]
];

const historyData = [
["1956","Formation of Andhra Pradesh","à°†à°‚à°§à±à°°à°ªà±à°°à°¦à±‡à°¶à± à°°à°¾à°·à±à°Ÿà±à°° à°à°°à±à°ªà°¾à°Ÿà±"],
["1969","Jai Telangana movement","à°œà±ˆ à°¤à±†à°²à°‚à°—à°¾à°£ à°‰à°¦à±à°¯à°®à°‚"],
["2001","Renewed phase of statehood movement","à°¤à±†à°²à°‚à°—à°¾à°£ à°‰à°¦à±à°¯à°®à°‚à°²à±‹ à°•à±Šà°¤à±à°¤ à°¦à°¶"],
["2009","Major mobilisation for statehood","à°°à°¾à°·à±à°Ÿà±à°° à°¸à°¾à°§à°¨ à°•à±‹à°¸à°‚ à°µà°¿à°¸à±à°¤à±ƒà°¤ à°‰à°¦à±à°¯à°®à°‚"],
["02.06.2014","Formation of Telangana State","à°¤à±†à°²à°‚à°—à°¾à°£ à°°à°¾à°·à±à°Ÿà±à°° à°†à°µà°¿à°°à±à°­à°¾à°µà°‚"]
];

const statuses = {
    "proposed":["Proposed","à°ªà±à°°à°¤à°¿à°ªà°¾à°¦à°¿à°‚à°šà°¬à°¡à°¿à°¨à°µà°¿"],
    "under-discussion":["Under Discussion","à°šà°°à±à°šà°²à±‹ à°‰à°¨à±à°¨à°µà°¿"],
    "representation-submitted":["Representation Submitted","à°µà°¿à°¨à°¤à°¿à°ªà°¤à±à°°à°‚ à°¸à°®à°°à±à°ªà°¿à°‚à°šà°¿à°¨à°µà°¿"],
    "in-progress":["In Progress","à°ªà±à°°à±‹à°—à°¤à°¿à°²à±‹ à°‰à°¨à±à°¨à°µà°¿"],
    "completed":["Completed","à°ªà±‚à°°à±à°¤à°¯à°¿à°¨à°µà°¿"],
    "on-hold":["On Hold","à°¤à°¾à°¤à±à°•à°¾à°²à°¿à°•à°‚à°—à°¾ à°¨à°¿à°²à°¿à°ªà°¿à°¨à°µà°¿"],
    "closed":["Closed","à°®à±à°—à°¿à°¸à°¿à°¨à°µà°¿"]
};

function publicRecords(records) {
    const ids = new Set();

    return (Array.isArray(records) ? records : []).filter(r => {
        if (!r || !r.id || ids.has(r.id) ||
            r.verified !== true || r.published !== true) {
            return false;
        }
        ids.add(r.id);
        return true;
    });
}

function cardGrid(id,items,proposal=false,timeline=false) {
    const root = $(id);
    root.replaceChildren();

    items.forEach((item,i) => {
        const card = create("article",undefined,
                            timeline ? "" : "card");

        if (!timeline) {
            card.append(create("span",
                String(i+1).padStart(2,"0"),"number"));
        }

        card.append(create("h3",t(item[0],item[1])));

        if (proposal) {
            card.append(create("span",
                t("Proposed idea","à°ªà±à°°à°¤à°¿à°ªà°¾à°¦à°¿à°¤ à°†à°²à±‹à°šà°¨"),"badge"));
        }

        card.append(create("p",t(item[2],item[3])));
        root.append(card);
    });
}

function empty(root,en,te) {
    root.append(create("div",t(en,te),"empty"));
}

function imagePath(src) {
    return typeof src === "string" &&
        /^assets\/images\/[\w./-]+\.(png|webp|jpg|jpeg|avif)$/i.test(src)
        && !src.includes("..");
}

function addImage(root,path,alt) {
    if (!imagePath(path)) return;
    const img = create("img",undefined,"gallery-photo");
    img.src = path;
    img.alt = alt;
    img.loading = "lazy";
    root.append(img);
}

function renderDashboard() {
    const records = publicRecords(R.initiatives)
        .filter(r => r.titleEn &&
        Object.prototype.hasOwnProperty.call(statuses,r.status));

    const issues = publicRecords(R.documentedPublicIssues);
    const meetings = publicRecords(R.communityMeetings);

    const counts = [
        ["proposed",null],
        ["under-discussion",null],
        ["representation-submitted",null],
        ["in-progress",null],
        ["completed",null],
        ["on-hold",null],
        ["closed",null]
    ];

    const metrics = $("metrics");
    metrics.replaceChildren();

    function metric(label,value) {
        const el = create("div",undefined,"metric");
        el.append(create("strong",value));
        el.append(create("span",label));
        metrics.append(el);
    }

    counts.forEach(([status]) => {
        metric(t(...statuses[status]),
            records.length ?
            records.filter(r => r.status === status).length : "â€”");
    });

    metric(t("Documented Public Issues","à°¨à°®à±‹à°¦à±ˆà°¨ à°ªà±à°°à°œà°¾ à°¸à°®à°¸à±à°¯à°²à±"),
           issues.length || "â€”");

    metric(t("Community Meetings","à°ªà±à°°à°œà°¾ à°¸à°®à°¾à°µà±‡à°¶à°¾à°²à±"),
           meetings.length || "â€”");

    $("dashboardDate").textContent = R.lastUpdated ?
        t("Last updated: ","à°šà°¿à°µà°°à°¿ à°¨à°µà±€à°•à°°à°£: ")+R.lastUpdated :
        t("No reporting date published yet. A dash means no published data.",
          "à°¨à°µà±€à°•à°°à°£ à°¤à±‡à°¦à±€ à°‡à°‚à°•à°¾ à°ªà±à°°à°šà±à°°à°¿à°‚à°šà°²à±‡à°¦à±. à°¡à°¾à°·à± à°…à°‚à°Ÿà±‡ à°ªà±à°°à°šà±à°°à°¿à°¤ à°¸à°®à°¾à°šà°¾à°°à°‚ à°²à±‡à°¦à±.");

    const select = $("status");
    const previous = select.value;

    select.replaceChildren();

    select.add(new Option(t("All statuses","à°…à°¨à±à°¨à°¿ à°¸à±à°¥à°¿à°¤à±à°²à±"),""));

    Object.entries(statuses).forEach(([key,label]) => {
        select.add(new Option(t(...label),key));
    });

    select.value = previous;

    $("search").placeholder =
        t("Search initiatives","à°•à°¾à°°à±à°¯à°•à±à°°à°®à°¾à°²à°¨à± à°µà±†à°¤à°•à°‚à°¡à°¿");

    function display() {
        const root = $("initiativeList");
        root.replaceChildren();

        const term = $("search").value.trim().toLowerCase();

        const matching = records.filter(r => {
            const text = [
                field(r,"title"),field(r,"category"),
                field(r,"location"),field(r,"problem")
            ].join(" ").toLowerCase();

            return (!select.value || r.status === select.value)
                && text.includes(term);
        });

        matching.forEach(r => {
            const card = create("article",undefined,"card");

            card.append(create("h3",field(r,"title")));
            card.append(create("span",t(...statuses[r.status]),"badge"));

            const fields = [
                ["location","Location","à°ªà±à°°à°¾à°‚à°¤à°‚"],
                ["problem","Problem","à°¸à°®à°¸à±à°¯"],
                ["solution","Proposed solution","à°ªà±à°°à°¤à°¿à°ªà°¾à°¦à°¿à°¤ à°ªà°°à°¿à°·à±à°•à°¾à°°à°‚"],
                ["role","My role","à°¨à°¾ à°ªà°¾à°¤à±à°°"]
            ];

            fields.forEach(([key,en,te]) => {
                const value = field(r,key);
                if (value) {
                    card.append(create("p",t(en,te)+": "+value));
                }
            });

            const actions = field(r,"actions");

            if (Array.isArray(actions) && actions.length) {
                card.append(create("strong",
                    t("Actions taken","à°¤à±€à°¸à±à°•à±à°¨à±à°¨ à°šà°°à±à°¯à°²à±")));

                const list = create("ul");

                actions.forEach(action =>
                    list.append(create("li",action)));

                card.append(list);
            }

            (Array.isArray(r.evidence) ? r.evidence : [])
                .filter(e => e && e.approved === true)
                .forEach(e => {
                    if (imagePath(e.url)) {
                        addImage(card,e.url,field(e,"caption"));
                    } else if (
                        typeof e.url === "string" &&
                        /^https:\/\//i.test(e.url)
                    ) {
                        const a = create("a",
                            field(e,"caption") ||
                            t("Supporting document","à°†à°§à°¾à°° à°ªà°¤à±à°°à°‚"),
                            "contact-link");

                        a.href = e.url;
                        a.target = "_blank";
                        a.rel = "noopener noreferrer";
                        card.append(a);
                    }
                });

            if (r.updated) card.append(create("small",r.updated));
            root.append(card);
        });

        if (!matching.length) {
            empty(root,
                records.length ?
                "No matching initiatives." :
                "Verified initiative records will appear here when published.",
                records.length ?
                "à°¸à°°à°¿à°ªà±‹à°²à±‡ à°•à°¾à°°à±à°¯à°•à±à°°à°®à°¾à°²à± à°²à±‡à°µà±." :
                "à°¨à°¿à°°à±à°§à°¾à°°à°¿à°‚à°šà°¿à°¨ à°•à°¾à°°à±à°¯à°•à±à°°à°®à°¾à°² à°µà°¿à°µà°°à°¾à°²à± à°ªà±à°°à°šà±à°°à°¿à°‚à°šà°¿à°¨à°ªà±à°ªà±à°¡à± à°‡à°•à±à°•à°¡ à°•à°¨à°¿à°ªà°¿à°¸à±à°¤à°¾à°¯à°¿.");
        }
    }

    $("search").oninput = display;
    select.onchange = display;

    display();
}

function renderPosts(id,records,en,te) {
    const root = $(id);
    root.replaceChildren();

    const items = publicRecords(records)
        .filter(r => r.titleEn)
        .sort((a,b) =>
            String(b.date || "").localeCompare(String(a.date || "")));

    items.forEach(r => {
        const card = create("article",undefined,"card");

        addImage(card,r.photo,field(r,"title"));

        if (r.date) card.append(create("small",r.date));

        card.append(create("h3",field(r,"title")));
        card.append(create("p",field(r,"summary")));

        const body = field(r,"body");

        if (Array.isArray(body) && body.length) {
            const details = create("details");
            details.append(create("summary",
                t("Read more","à°®à°°à°¿à°‚à°¤ à°šà°¦à°µà°‚à°¡à°¿")));

            body.forEach(p => details.append(create("p",p)));
            card.append(details);
        }

        root.append(card);
    });

    if (!items.length) empty(root,en,te);
}

function renderGallery() {
    const root = $("galleryGrid");
    root.replaceChildren();

    const items = [
        {
            src:C.photoUrl,
            captionEn:C.nameEn,
            captionTe:C.nameTe
        },
        ...publicRecords(R.gallery)
    ];

    items.filter(r => imagePath(r.src)).forEach(r => {
        const card = create("article",undefined,"card");

        addImage(card,r.src,field(r,"caption"));

        card.append(create("h3",field(r,"caption")));

        if (r.date) card.append(create("small",r.date));

        root.append(card);
    });
}

let frame = null;
let playing = false;

function stopHistory(complete=false) {
    if (frame !== null) cancelAnimationFrame(frame);

    frame = null;
    playing = false;

    $("progress").value = complete ? 100 : 0;

    $("history").querySelectorAll("article").forEach(e =>
        e.classList.remove("active"));

    $("playHistory").textContent = t(
        "â–¶ Play Timeline â€” 10 Seconds",
        "à°šà°°à°¿à°¤à±à°°à°¨à± à°šà±‚à°¡à°‚à°¡à°¿ â€” 10 à°¸à±†à°•à°¨à±à°²à±"
    );
}

function renderHistory() {
    stopHistory();

    const root = $("history");
    root.replaceChildren();

    historyData.forEach(([year,en,te]) => {
        const card = create("article",undefined,"glass");
        card.append(create("strong",year));
        card.append(create("span",t(en,te)));
        root.append(card);
    });
}

$("playHistory").addEventListener("click",() => {
    if (playing) {
        stopHistory();
        return;
    }

    playing = true;
    $("playHistory").textContent = t("â–  Stop","à°†à°ªà°‚à°¡à°¿");

    const start = performance.now();
    const cards = Array.from($("history").children);

    function tick(now) {
        const elapsed = now - start;
        const index = Math.min(4,Math.floor(elapsed/2000));

        $("progress").value = Math.min(100,elapsed/100);

        cards.forEach((c,i) =>
            c.classList.toggle("active",i===index));

        if (elapsed < 10000) {
            frame = requestAnimationFrame(tick);
        } else {
            stopHistory(true);
        }
    }

    frame = requestAnimationFrame(tick);
});

function render() {
    document.documentElement.lang = lang;

    document.title = t(
        "Gurram Pavan Kumar Goud | Software Engineer & Community Development",
        "à°—à±à°°à±à°°à°‚ à°ªà°µà°¨à± à°•à±à°®à°¾à°°à± à°—à±Œà°¡à± | à°¸à°¾à°«à±à°Ÿà±â€Œà°µà±‡à°°à± à°‡à°‚à°œà°¨à±€à°°à± à°®à°°à°¿à°¯à± à°¸à°¾à°®à°¾à°œà°¿à°• à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿"
    );

    originalTexts.forEach(e => {
        e.textContent = t(e.dataset.en,e.dataset.te);
    });

    $("language").textContent = lang === "en" ? "à°¤à±†à°²à±à°—à±" : "English";

    $("language").setAttribute("aria-label",
        lang === "en" ? "Switch to Telugu" : "Switch to English");

    cardGrid("values",values);
    cardGrid("career",career,false,true);
    cardGrid("expertise",expertise);
    cardGrid("priorities",priorities,true);
    cardGrid("aiGrid",ai,true);

    renderDashboard();

    renderPosts("activities",R.activities,
        "Community activities and approved updates will appear here.",
        "à°•à°¾à°°à±à°¯à°•à±à°°à°®à°¾à°²à± à°®à°°à°¿à°¯à± à°¤à°¾à°œà°¾ à°¸à°®à°¾à°šà°¾à°°à°‚ à°‡à°•à±à°•à°¡ à°ªà±à°°à°šà±à°°à°¿à°‚à°šà°¬à°¡à°¤à°¾à°¯à°¿.");

    renderPosts("articlesGrid",R.articles,
        "Published articles and personal perspectives will appear here.",
        "à°ªà±à°°à°šà±à°°à°¿à°‚à°šà°¿à°¨ à°µà±à°¯à°¾à°¸à°¾à°²à± à°®à°°à°¿à°¯à± à°†à°²à±‹à°šà°¨à°²à± à°‡à°•à±à°•à°¡ à°•à°¨à°¿à°ªà°¿à°¸à±à°¤à°¾à°¯à°¿.");

    renderGallery();
    renderHistory();
}

$("language").addEventListener("click",() => {
    lang = lang === "en" ? "te" : "en";

    try {
        localStorage.setItem("gpkg_site_lang",lang);
    } catch {}

    render();
});

function closeMenu() {
    $("navigation").classList.remove("open");
    $("menu").setAttribute("aria-expanded","false");
}

$("menu").addEventListener("click",() => {
    const opened = $("navigation").classList.toggle("open");
    $("menu").setAttribute("aria-expanded",String(opened));
});

$("navigation").addEventListener("click",closeMenu);

document.addEventListener("keydown",e => {
    if (e.key === "Escape" &&
        $("navigation").classList.contains("open")) {
        closeMenu();
        $("menu").focus();
    }
});

document.querySelectorAll(".wa").forEach(a =>
    a.href = "https://wa.me/"+C.links.whatsappNumber);

document.querySelectorAll(".fb").forEach(a =>
    a.href = C.links.facebook);

document.querySelectorAll(".ig").forEach(a =>
    a.href = C.links.instagram);

if (C.links.email) {
    $("email").href = "mailto:"+C.links.email;
    $("email").textContent = C.links.email;
    $("email").hidden = false;
}

$("message").addEventListener("input",() => {
    $("message").setCustomValidity("");
});

$("contactForm").addEventListener("submit",e => {
    e.preventDefault();

    const message = $("message").value.trim();

    if (!message) {
        $("message").setCustomValidity(
            t("Please enter a message.","à°¦à°¯à°šà±‡à°¸à°¿ à°¸à°‚à°¦à±‡à°¶à°‚ à°¨à°®à±‹à°¦à± à°šà±‡à°¯à°‚à°¡à°¿."));

        $("message").reportValidity();
        return;
    }

    const person = $("person").value.trim();
    const area = $("area").value.trim();

    const draft = [
        t("Hello Pavan Kumar Goud,","à°¨à°®à°¸à±à°•à°¾à°°à°‚ à°ªà°µà°¨à± à°•à±à°®à°¾à°°à± à°—à±Œà°¡à± à°—à°¾à°°à±,"),
        person ? t("Name: ","à°ªà±‡à°°à±: ")+person : "",
        t("Subject: ","à°µà°¿à°·à°¯à°‚: ")+$("subject").value,
        area ? t("Area: ","à°ªà±à°°à°¾à°‚à°¤à°‚: ")+area : "",
        message
    ].filter(Boolean).join("\n");

    window.open(
        "https://wa.me/"+C.links.whatsappNumber+
        "?text="+encodeURIComponent(draft),
        "_blank",
        "noopener,noreferrer"
    );
});

$("year").textContent = new Date().getFullYear();

render();

})();