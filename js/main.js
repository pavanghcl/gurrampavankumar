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
"Transparency","పారదర్శకత",
"Clear communication about ideas, actions and their current status.",
"ఆలోచనలు, చర్యలు మరియు వాటి స్థితిపై స్పష్టమైన సమాచారం."
],
[
"Systems Thinking","వ్యవస్థాగత ఆలోచన",
"Understanding root causes before recommending practical solutions.",
"ఆచరణాత్మక పరిష్కారాల కోసం సమస్యల మూల కారణాలను అర్థం చేసుకోవడం."
],
[
"Community Participation","ప్రజల భాగస్వామ్యం",
"Listening to local perspectives and encouraging constructive discussion.",
"స్థానిక అభిప్రాయాలను విని నిర్మాణాత్మక చర్చలను ప్రోత్సహించడం."
],
[
"Responsible Innovation","బాధ్యతాయుతమైన ఆవిష్కరణ",
"Exploring technology that respects privacy and human judgement.",
"గోప్యత మరియు మానవ నిర్ణయాలకు ప్రాధాన్యమిచ్చే సాంకేతికత."
]
];

const career = [
[
"Enterprise Systems","ఎంటర్‌ప్రైజ్ సిస్టమ్స్",
"Professional experience with AIX, Linux, Windows and enterprise infrastructure operations.",
"AIX, Linux, Windows మరియు మౌలిక సదుపాయాల నిర్వహణలో అనుభవం."
],
[
"Cloud, Reliability & Automation","క్లౌడ్ మరియు ఆటోమేషన్",
"Experience across cloud infrastructure, reliability engineering, automation and AIOps.",
"క్లౌడ్, విశ్వసనీయత ఇంజనీరింగ్, ఆటోమేషన్ మరియు AIOpsలో అనుభవం."
],
[
"AI & Digital Transformation","కృత్రిమ మేధస్సు మరియు డిజిటల్ మార్పు",
"An interest in the responsible application of AI and technology-driven governance.",
"బాధ్యతాయుతమైన AI వినియోగం మరియు సాంకేతిక ఆధారిత పాలనపై ఆసక్తి."
]
];

const expertise = [
["AIX & Linux","AIX మరియు Linux",
"Enterprise operating systems.","ఎంటర్‌ప్రైజ్ ఆపరేటింగ్ సిస్టమ్స్."],

["Windows","Windows",
"Enterprise infrastructure operations.","మౌలిక సదుపాయాల నిర్వహణ."],

["Cloud Infrastructure","క్లౌడ్ మౌలిక సదుపాయాలు",
"Cloud technology and operations.","క్లౌడ్ సాంకేతికత మరియు నిర్వహణ."],

["Site Reliability Engineering","సైట్ రిలయబిలిటీ ఇంజనీరింగ్",
"Service reliability and availability.","సేవల విశ్వసనీయత మరియు లభ్యత."],

["Automation","ఆటోమేషన్",
"Reducing repetitive operational work.","పునరావృత పనులను తగ్గించడం."],

["AIOps","AIOps",
"Intelligent IT operations and monitoring.","తెలివైన ఐటీ నిర్వహణ మరియు పర్యవేక్షణ."]
];

const priorities = [
[
"Village Development","గ్రామీణ అభివృద్ధి",
"Explore local plans for drinking water, drainage, roads and shared spaces.",
"తాగునీరు, డ్రైనేజీ, రహదారులు మరియు ప్రజా స్థలాల అభివృద్ధికి ప్రణాళికలు."
],
[
"Municipal Infrastructure","మున్సిపల్ మౌలిక సదుపాయాలు",
"Encourage systematic documentation of road, drainage and streetlight needs.",
"రోడ్లు, డ్రైనేజీ మరియు వీధి దీపాల అవసరాలను క్రమబద్ధంగా నమోదు చేయడం."
],
[
"Education","విద్య",
"Explore digital learning, career guidance and better facilities for government schools.",
"ప్రభుత్వ పాఠశాలల్లో డిజిటల్ విద్య, కెరీర్ మార్గదర్శనం మరియు మెరుగైన సదుపాయాలు."
],
[
"Healthcare","వైద్యం",
"Promote awareness of accessible healthcare and reliable health information.",
"అందుబాటులో ఉన్న వైద్య సేవలు మరియు విశ్వసనీయ ఆరోగ్య సమాచారంపై అవగాహన."
],
[
"Youth Empowerment","యువత సాధికారత",
"Consider mentorship, digital literacy and employment-readiness programmes.",
"మార్గదర్శనం, డిజిటల్ అక్షరాస్యత మరియు ఉపాధి నైపుణ్యాల అభివృద్ధి."
],
[
"Farmers' Welfare","రైతుల సంక్షేమం",
"Explore access to trusted agricultural information and official support resources.",
"విశ్వసనీయ వ్యవసాయ సమాచారం మరియు అధికారిక సహాయ వనరులపై అవగాహన."
],
[
"Public Health & Sanitation","ప్రజారోగ్యం మరియు పారిశుధ్యం",
"Encourage waste segregation, cleaner public spaces and sanitation awareness.",
"వ్యర్థాల వేరు చేయడం, పరిశుభ్రత మరియు పారిశుధ్యంపై అవగాహన."
],
[
"Cultural Heritage","సాంస్కృతిక వారసత్వం",
"Encourage documentation and appreciation of Telangana's history and traditions.",
"తెలంగాణ చరిత్ర మరియు సంప్రదాయాల పరిరక్షణకు ప్రోత్సాహం."
],
[
"Digital Governance","డిజిటల్ పాలన",
"Explore simpler access to public information and transparent service tracking.",
"ప్రజా సమాచారం సులభంగా పొందడం మరియు సేవల పురోగతిని పారదర్శకంగా తెలుసుకోవడం."
]
];

const ai = [
[
"AI-Assisted Grievance Management","AI ఆధారిత ఫిర్యాదుల నిర్వహణ",
"AI could help classify concerns, while responsible people review decisions.",
"ఫిర్యాదుల వర్గీకరణకు AI సహాయం చేయవచ్చు. నిర్ణయాలను మనుషులే సమీక్షించాలి."
],
[
"Public Service Monitoring","ప్రజా సేవల పర్యవేక్షణ",
"Explore accessible dashboards for service requests and progress updates.",
"ప్రజా సేవల అభ్యర్థనలు మరియు పురోగతి వివరాలకు డ్యాష్‌బోర్డులు."
],
[
"Transparent Project Tracking","పారదర్శక ప్రాజెక్టు పర్యవేక్షణ",
"Consider publishing approved milestones and progress information.",
"ఆమోదించిన ప్రాజెక్టుల పురోగతి వివరాలను ప్రజలకు అందించడం."
],
[
"Smart Sanitation","స్మార్ట్ పారిశుధ్యం",
"Explore data-informed waste collection schedules and service feedback.",
"సమాచార ఆధారిత చెత్త సేకరణ ప్రణాళికలు మరియు ప్రజల అభిప్రాయాలు."
],
[
"Data-Driven Infrastructure","సమాచార ఆధారిత మౌలిక సదుపాయాలు",
"Use aggregated information to help identify recurring local infrastructure needs.",
"స్థానిక మౌలిక సదుపాయాల అవసరాలను గుర్తించడానికి సమగ్ర సమాచారం."
],
[
"Digital Skills for Youth","యువతకు డిజిటల్ నైపుణ్యాలు",
"Encourage practical education in technology, AI and digital responsibility.",
"సాంకేతికత, AI మరియు డిజిటల్ బాధ్యతపై ఆచరణాత్మక శిక్షణ."
]
];

const historyData = [
["1956","Formation of Andhra Pradesh","ఆంధ్రప్రదేశ్ రాష్ట్ర ఏర్పాటు"],
["1969","Jai Telangana movement","జై తెలంగాణ ఉద్యమం"],
["2001","Renewed phase of statehood movement","తెలంగాణ ఉద్యమంలో కొత్త దశ"],
["2009","Major mobilisation for statehood","రాష్ట్ర సాధన కోసం విస్తృత ఉద్యమం"],
["02.06.2014","Formation of Telangana State","తెలంగాణ రాష్ట్ర ఆవిర్భావం"]
];

const statuses = {
    "proposed":["Proposed","ప్రతిపాదించబడినవి"],
    "under-discussion":["Under Discussion","చర్చలో ఉన్నవి"],
    "representation-submitted":["Representation Submitted","వినతిపత్రం సమర్పించినవి"],
    "in-progress":["In Progress","పురోగతిలో ఉన్నవి"],
    "completed":["Completed","పూర్తయినవి"],
    "on-hold":["On Hold","తాత్కాలికంగా నిలిపినవి"],
    "closed":["Closed","ముగిసినవి"]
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
                t("Proposed idea","ప్రతిపాదిత ఆలోచన"),"badge"));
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
            records.filter(r => r.status === status).length : "—");
    });

    metric(t("Documented Public Issues","నమోదైన ప్రజా సమస్యలు"),
           issues.length || "—");

    metric(t("Community Meetings","ప్రజా సమావేశాలు"),
           meetings.length || "—");

    $("dashboardDate").textContent = R.lastUpdated ?
        t("Last updated: ","చివరి నవీకరణ: ")+R.lastUpdated :
        t("No reporting date published yet. A dash means no published data.",
          "నవీకరణ తేదీ ఇంకా ప్రచురించలేదు. డాష్ అంటే ప్రచురిత సమాచారం లేదు.");

    const select = $("status");
    const previous = select.value;

    select.replaceChildren();

    select.add(new Option(t("All statuses","అన్ని స్థితులు"),""));

    Object.entries(statuses).forEach(([key,label]) => {
        select.add(new Option(t(...label),key));
    });

    select.value = previous;

    $("search").placeholder =
        t("Search initiatives","కార్యక్రమాలను వెతకండి");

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
                ["location","Location","ప్రాంతం"],
                ["problem","Problem","సమస్య"],
                ["solution","Proposed solution","ప్రతిపాదిత పరిష్కారం"],
                ["role","My role","నా పాత్ర"]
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
                    t("Actions taken","తీసుకున్న చర్యలు")));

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
                            t("Supporting document","ఆధార పత్రం"),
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
                "సరిపోలే కార్యక్రమాలు లేవు." :
                "నిర్ధారించిన కార్యక్రమాల వివరాలు ప్రచురించినప్పుడు ఇక్కడ కనిపిస్తాయి.");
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
                t("Read more","మరింత చదవండి")));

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
        "▶ Play Timeline — 10 Seconds",
        "చరిత్రను చూడండి — 10 సెకన్లు"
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
    $("playHistory").textContent = t("■ Stop","ఆపండి");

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
        "గుర్రం పవన్ కుమార్ గౌడ్ | సాఫ్ట్‌వేర్ ఇంజనీర్ మరియు సామాజిక అభివృద్ధి"
    );

    originalTexts.forEach(e => {
        e.textContent = t(e.dataset.en,e.dataset.te);
    });

    $("language").textContent = lang === "en" ? "తెలుగు" : "English";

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
        "కార్యక్రమాలు మరియు తాజా సమాచారం ఇక్కడ ప్రచురించబడతాయి.");

    renderPosts("articlesGrid",R.articles,
        "Published articles and personal perspectives will appear here.",
        "ప్రచురించిన వ్యాసాలు మరియు ఆలోచనలు ఇక్కడ కనిపిస్తాయి.");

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
            t("Please enter a message.","దయచేసి సందేశం నమోదు చేయండి."));

        $("message").reportValidity();
        return;
    }

    const person = $("person").value.trim();
    const area = $("area").value.trim();

    const draft = [
        t("Hello Pavan Kumar Goud,","నమస్కారం పవన్ కుమార్ గౌడ్ గారు,"),
        person ? t("Name: ","పేరు: ")+person : "",
        t("Subject: ","విషయం: ")+$("subject").value,
        area ? t("Area: ","ప్రాంతం: ")+area : "",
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