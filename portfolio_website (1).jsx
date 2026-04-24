import { useEffect, useMemo, useState } from "react";


function MailIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m4 8 8 6 8-6" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function GlobeIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14.5 14.5 0 0 1 0 18" />
      <path d="M12 3a14.5 14.5 0 0 0 0 18" />
    </svg>
  );
}

function FileTextIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
      <path d="M9 9h1" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function PortfolioWebsite() {
  
  const [lang, setLang] = useState("zh");
  const [activeProject, setActiveProject] = useState(0);
  const [activeImage, setActiveImage] = useState(0);

  const placeholderImages = [
    {
      src: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
      alt: { zh: "舞台空間示意圖", en: "Stage atmosphere placeholder" },
    },
    {
      src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
      alt: { zh: "演出燈光示意圖", en: "Performance lighting placeholder" },
    },
    {
      src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
      alt: { zh: "現場演出示意圖", en: "Live event placeholder" },
    },
  ];

  const copy = {
    zh: {
      name: "黃冠鳴",
      nameEn: "Kuan-Ming Huang",
      role: "燈光、舞台設計、活動策劃與技術統籌",
      intro:
        "以設計為核心，專注於表演藝術與展演現場的空間建構。擅長在創作概念與執行條件之間轉譯並形成清晰的設計語言，透過空間、光線與現場節奏的編排，建立具有敘事性與感知層次的整體場域。",
      navAbout: "About Me",
      navWorks: "作品",
      navResume: "履歷",
      navServices: "服務",
      navContact: "聯絡",
      selectedWorks: "Selected Works",
      archive: "Project Archive",
      profile: "Profile",
      experience: "Resume",
      services: "Services",
      contact: "Contact",
      overview: "作品概述",
      credits: "職務",
      year: "年份",
      scope: "工作內容",
      openFor: "目前可承接演出、展覽、活動與空間相關合作。",
      contactText:
        "若你正在籌備演出、展覽、品牌活動或需要現場技術整合，歡迎來信洽談。我可依據場地條件、預算與創作方向，提出合適的技術與視覺執行方案。",
      contactCTA: "Email 聯絡",
      imageGuide: "你之後可把這裡換成自己的作品照片，支援每個專案多張圖片切換。",
      gallery: "作品圖像",
      imageNote: "目前先以示意圖佔位，可直接替換為真實照片網址或本地檔案路徑。",
      resumeNote: "以下可替換為你的真實製作名單、合作單位與職稱。",
      servicesList: [
        "燈光／舞台設計 Lighting & Stage Design",
        "展場／空間設計 Exhibition / Spatial Design",
        "活動策劃 Event Planning",
        "活動／展演統籌 Event / Production Direction",
        "硬體統籌 Technical Director",
        "前期技術溝通與系統規劃 Pre-production Planning",
      ],
    },
    en: {
      name: "Kuan-Ming Huang",
      nameEn: "Kuan-Ming Huang",
      role: "Lighting, Stage Design, Event Planning & Technical Direction",
      intro:
        "Working across performance, exhibition, and live production, I focus on translating artistic ideas into precise technical systems. My practice combines lighting, spatial awareness, visual integration, and on-site execution.",
      navAbout: "About",
      navWorks: "Works",
      navResume: "Resume",
      navServices: "Services",
      navContact: "Contact",
      selectedWorks: "Selected Works",
      archive: "Project Archive",
      profile: "Profile",
      experience: "Resume",
      services: "Services",
      contact: "Contact",
      overview: "Overview",
      credits: "Role",
      year: "Year",
      scope: "Scope",
      openFor: "Available for performance, exhibition, event, and spatial collaborations.",
      contactText:
        "If you are developing a performance, exhibition, branded event, or need integrated technical production, feel free to get in touch. I can help shape an execution plan based on venue conditions, budget, and creative direction.",
      contactCTA: "Email Me",
      imageGuide: "This layout supports multiple images per project so you can replace placeholders with your own work later.",
      gallery: "Gallery",
      imageNote: "Placeholder images are used for now. Replace them with your own image URLs or local file paths.",
      resumeNote: "Replace the placeholders below with your actual productions, collaborators, and titles.",
      servicesList: [
        "燈光／舞台設計 Lighting & Stage Design",
        "展場／空間設計 Exhibition / Spatial Design",
        "活動策劃 Event Planning",
        "活動／展演統籌 Event / Production Direction",
        "硬體統籌 Technical Director",
        "前期技術溝通與系統規劃 Pre-production Planning",
      ],
    },
  };

  const projects = useMemo(
    () => [
      {
        id: "L-2026-01",
        title: { zh: "《金龍》", en: "The Golden Dragon" },
        category: { zh: "劇場演出", en: "Performance" },
        year: "2026",
        role: { zh: "燈光設計", en: "Lighting Designer" },
        scope: {
          zh: ["燈光設計", "Cue 架構", "現場對焦"],
          en: ["Lighting Design", "Cue Structure", "Focusing"],
        },
        description: {
          zh: "以演員動線與空間切換為核心，建立流動的光區與節奏，支撐多重敘事層次。",
          en: "A lighting system driven by performer pathways and spatial transitions, supporting multi-layered narrative shifts.",
        },
        client: { zh: "台灣藝術大學", en: "National Taiwan University of Arts" },
        images: placeholderImages,
      },
      {
        id: "L-2025-01",
        title: { zh: "《貓在象群裡》", en: "A Cat Among Elephants" },
        category: { zh: "劇場演出", en: "Performance" },
        year: "2025",
        role: { zh: "燈光設計", en: "Lighting Designer" },
        scope: {
          zh: ["光區設計", "節奏控制"],
          en: ["Light Zoning", "Rhythm Control"],
        },
        description: {
          zh: "以低限變化建立空間張力，讓觀眾聚焦於角色與關係。",
          en: "Minimal transitions create spatial tension and direct focus toward character relationships.",
        },
        client: {
          zh: "夜間候車亭",
          en: "Night Bus Stop Theatre"
        },
        images: [
          { src: "/mnt/data/20250824_夜間候車亭_貓在象群裡_＠TPAC PHOTO by陳奕碩-1.jpg", alt: { zh: "舞台全景與觀眾關係", en: "Stage overview with audience" } },
          { src: "/mnt/data/20250824_夜間候車亭_貓在象群裡_＠TPAC PHOTO by陳奕碩-5.jpg", alt: { zh: "角色動作與光影切割", en: "Performer movement and light slicing" } },
          { src: "/mnt/data/20250824_夜間候車亭_貓在象群裡_＠TPAC PHOTO by陳奕碩-10.jpg", alt: { zh: "群像構圖與層次", en: "Ensemble composition and layers" } },
          { src: "/mnt/data/20250824_夜間候車亭_貓在象群裡_＠TPAC PHOTO by陳奕碩-9.jpg", alt: { zh: "人物與梯具空間關係", en: "Spatial relation with ladders" } },
          { src: "/mnt/data/MOU_9357.jpg", alt: { zh: "暖色段落氛圍", en: "Warm tone scene" } },
          { src: "/mnt/data/MOU_9410.jpg", alt: { zh: "冷色段落與節奏", en: "Cool tone rhythm" } },
          { src: "/mnt/data/MOU_9432.jpg", alt: { zh: "動態群舞與光區", en: "Dynamic ensemble and zones" } },
          { src: "/mnt/data/MOU_9434.jpg", alt: { zh: "單人聚焦", en: "Solo focus" } },
          { src: "/mnt/data/MOU_9447.jpg", alt: { zh: "側面輪廓光", en: "Side silhouette lighting" } },
          { src: "/mnt/data/MOU_9460.jpg", alt: { zh: "空間深度與層次", en: "Depth and layering" } }
        ],
      },
      {
        id: "L-2024-01",
        title: { zh: "《鶯鶯》", en: "Ying-Ying" },
        category: { zh: "劇場演出", en: "Performance" },
        year: "2024",
        role: { zh: "燈光設計", en: "Lighting Designer" },
        scope: {
          zh: ["氛圍建立", "光影層次"],
          en: ["Atmosphere", "Light Layering"],
        },
        description: {
          zh: "透過光影層次與方向性，建構詩性空間感。",
          en: "Directional light and layering construct a poetic spatial atmosphere.",
        },
        client: { zh: "圓仔花意識拼貼劇坊", en: "Yuan Zai Hua Theatre" },
        images: [
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_7.jpg", alt: { zh: "化妝桌場景與角色獨白", en: "Dressing table scene and monologue" } },
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_6.jpg", alt: { zh: "角色側身光影", en: "Side profile in stage light" } },
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_5.jpg", alt: { zh: "人物動作與服裝質地", en: "Gesture and costume texture" } },
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_4.jpg", alt: { zh: "場景一隅與空間氛圍", en: "Scenic corner and atmosphere" } },
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_3.jpg", alt: { zh: "整體舞台景片與投影字樣", en: "Full stage composition with projected title" } },
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_2.jpg", alt: { zh: "桌燈與服裝細節", en: "Lamp and costume details" } },
          { src: "/mnt/data/LINE_ALBUM_鶯鶯演出劇照、紀錄照（攝影：洪詠清）_260423_1.jpg", alt: { zh: "角色表演特寫", en: "Performance close-up" } },
          { src: "/mnt/data/LINE_ALBUM_20241211裝臺燈光畫面紀錄_260423_2.jpg", alt: { zh: "舞台全景紀錄", en: "Stage-wide documentation" } },
          { src: "/mnt/data/LINE_ALBUM_20241211裝臺燈光畫面紀錄_260423_1.jpg", alt: { zh: "觀眾視角與場域關係", en: "Audience view and spatial relation" } }
        ],
      },
      {
        id: "TD-2025-01",
        title: { zh: "全國插畫徵集－2026台灣VC文化賞－【旅途】畫廊策展", en: "National Illustration Open Call – 2026 Taiwan VC Art Award – 'Journey' Gallery Curation" },
        category: { zh: "策展／展覽", en: "Curatorial / Exhibition" },
        year: "2025",
        role: { zh: "空間策展／統籌", en: "Spatial Curator / Coordinator" },
        scope: {
          zh: ["技術整合", "流程管理", "現場執行"],
          en: ["System Integration", "Show Flow", "Execution"],
        },
        description: {
          zh: "以「旅途」為主題進行展覽空間策劃，整合作品動線、觀看節奏與場域關係，建立完整的觀展敘事體驗。",
          en: "Curated a spatial narrative around the theme 'Journey', integrating circulation, viewing rhythm, and spatial relationships into a cohesive exhibition experience.",
        },
        client: { zh: "台灣VC文化賞", en: "Taiwan VC Art Award" },
        images: [placeholderImages[2], placeholderImages[1], placeholderImages[0]],
      },
      {
        id: "SP-2025-01",
        title: { zh: "《棚－子弟站棚》", en: "Shed – Traditional Setup" },
        category: { zh: "舞台空間", en: "Stage / Spatial" },
        year: "2025",
        role: { zh: "舞台與空間設計", en: "Stage & Spatial Design" },
        scope: {
          zh: ["空間構成", "材料運用"],
          en: ["Spatial Composition", "Material Study"],
        },
        description: {
          zh: "以傳統棚架語彙轉化為當代表演空間。",
          en: "Reinterpreting traditional scaffold structures into contemporary stage language.",
        },
        client: { zh: "壞鞋子舞蹈劇場", en: "Bad Shoes Dance Theatre" },
        images: [placeholderImages[0], placeholderImages[1], placeholderImages[2]],
      },
      {
        id: "SP-2024-02",
        title: { zh: "《實驗用劇展》", en: "Experimental Theatre Showcase" },
        category: { zh: "舞台／空間", en: "Stage / Spatial" },
        year: "2024",
        role: { zh: "空間設計", en: "Spatial Design" },
        scope: {
          zh: ["空間配置", "動線設計"],
          en: ["Spatial Layout", "Circulation Design"],
        },
        description: {
          zh: "以實驗性展演為核心，透過空間配置與觀眾動線建立觀看關係。",
          en: "An experimental exhibition format focusing on spatial layout and audience circulation.",
        },
        client: { zh: "不三不四創作體", en: "B3B4 Collective" },
        images: [
          { src: "/mnt/data/fxn 2025-01-12 151522.089.jpg", alt: { zh: "入口光線與球體動線", en: "Entrance lighting and ball flow" } },
          { src: "/mnt/data/IMG_3926.JPG", alt: { zh: "觀眾與裝置互動剪影", en: "Audience interaction silhouette" } },
          { src: "/mnt/data/IMG_3928.JPG", alt: { zh: "人物與空間入口關係", en: "Figure and threshold composition" } },
          { src: "/mnt/data/IMG_3933.JPG", alt: { zh: "球體堆疊與身體關係", en: "Body and ball composition" } },
          { src: "/mnt/data/IMG_3934.JPG", alt: { zh: "筆記牆與色彩氛圍", en: "Notes wall and color atmosphere" } }
        ],
      },
      {
        id: "TD-2023-01",
        title: { zh: "《O聚 Change》台灣設計展閉幕式", en: "O Gathering Change – Taiwan Design Expo Closing" },
        category: { zh: "大型活動", en: "Large-scale Event" },
        year: "2023",
        role: { zh: "技術統籌", en: "Technical Director" },
        scope: {
          zh: ["技術整合", "現場執行"],
          en: ["System Integration", "On-site Execution"],
        },
        description: {
          zh: "統籌大型活動技術系統，整合燈光、聲音與流程執行。",
          en: "Technical direction for a large-scale event integrating lighting, audio, and show execution.",
        },
        client: { zh: "台灣設計展（新北市）", en: "Taiwan Design Expo (New Taipei City)" },
        images: [
          { src: "/mnt/data/1607382051240.jpg", alt: { zh: "展場主視覺與入口空間", en: "Main visual and entrance space" } },
          { src: "/mnt/data/1611092092448.jpg", alt: { zh: "餐會與交流現場", en: "Dining and networking moment" } },
          { src: "/mnt/data/1610073974901.jpg", alt: { zh: "展場裝置與空間配置", en: "Installation and spatial layout" } },
          { src: "/mnt/data/1608582609871.jpg", alt: { zh: "演出舞台與觀眾關係", en: "Stage and audience relationship" } },
          { src: "/mnt/data/61433f35-f69a-4077-a3e5-6d4d834dbead.jpg", alt: { zh: "活動大合照與場域尺度", en: "Group photo and venue scale" } },
          { src: "/mnt/data/1604127082980.jpg", alt: { zh: "LED 主視覺與人流", en: "LED visual and audience flow" } }
        ],
      },
      {
        id: "EV-2026-01",
        title: { zh: "2026 39&You - gift from the future", en: "2026 39&You - gift from the future" },
        category: { zh: "活動硬體統籌／策劃", en: "Event Hardware & Planning" },
        year: "2026",
        role: { zh: "硬體統籌／活動策劃", en: "Technical Hardware Director / Event Planning" },
        scope: {
          zh: ["硬體規劃", "系統整合", "流程設計", "現場執行"],
          en: ["Hardware Planning", "System Integration", "Show Flow", "On-site Execution"],
        },
        description: {
          zh: "負責整體活動硬體與流程策劃，整合多媒體與現場條件，建立跨次元演出體驗。",
          en: "Led hardware and show planning, integrating multimedia systems and site conditions into a hybrid performance experience.",
        },
        client: { zh: "ボカロ虛擬歌姬交流會", en: "Vocaloid Virtual Singer Exchange" },
        images: [placeholderImages[1], placeholderImages[2], placeholderImages[0]],
      }
    ],
    []
  );

  const resume = [
    // Lighting Design
    { year: "2026", zh: "《金龍》｜燈光設計｜台灣藝術大學", en: "The Golden Dragon | Lighting Designer | NTUA" },
    { year: "2025", zh: "《青春禁忌遊戲》｜燈光設計｜台灣藝術大學", en: "Spring Awakening | Lighting Designer | NTUA" },
    { year: "2025", zh: "《去過新的生活》｜燈光設計｜離群值合作社", en: "A New Life | Lighting Designer | Outlier Co-op" },
    { year: "2025", zh: "《貓在象群裡》｜燈光設計｜夜間候車亭", en: "A Cat Among Elephants | Lighting Designer | Night Bus Stop Theatre" },
    { year: "2024", zh: "《鶯鶯》｜燈光設計｜圓仔花意識拼貼劇坊", en: "Ying-Ying | Lighting Designer | Yuan Zai Hua Theatre" },
    { year: "2024", zh: "《不可能在一個晚上演完莎士比亞全集吧?》｜燈光設計｜新生一號劇團", en: "All Shakespeare in One Night? | Lighting Designer | Freshman No.1 Theatre" },
    { year: "2023", zh: "《食用人間》｜燈光設計｜台北藝術大學", en: "Edible World | Lighting Designer | TNUA" },
    { year: "2023", zh: "《來吧!選擇中!》｜燈光設計｜臺師大表藝學程", en: "Come On! Make a Choice! | Lighting Designer | NTNU PA Program" },

    // Spatial / Stage
    { year: "2025", zh: "《棚－子弟站棚》｜舞台與空間設計｜壞鞋子舞蹈劇場", en: "Shed | Stage & Spatial Design | Bad Shoes Dance Theatre" },
    { year: "2024", zh: "《青春禁忌遊戲》｜舞台設計｜台灣藝術大學", en: "Spring Awakening | Stage Design | NTUA" },
    { year: "2024", zh: "《實驗用劇展》｜空間設計｜不三不四創作體", en: "Experimental Theatre | Spatial Design | B3B4 Collective" },
    { year: "2024", zh: "《小明的日記》｜空間設計｜隨遇而安工作室", en: "Xiaoming's Diary | Spatial Design | Suiyu Studio" },
    { year: "2023", zh: "《黑鳥》｜舞台設計｜台灣藝術大學", en: "Blackbird | Stage Design | NTUA" },
    { year: "2022", zh: "《薛西弗斯》｜舞台設計｜台灣藝術大學", en: "Sisyphus | Stage Design | NTUA" },

    // Technical Direction
    { year: "2026", zh: "UP CLOSE 國際藝術節｜技術統籌｜A.M. Playhouse", en: "UP CLOSE Festival | Technical Director | A.M. Playhouse" },
    { year: "2026", zh: "《太陽》新加坡站｜技術前置｜四把椅子", en: "The Sun (SG) | Technical Setup | Four Chairs" },
    { year: "2025", zh: "《嚎哮嘉年華》｜燈光技術指導｜嚎哮排演", en: "HowHow Carnival | Lighting Technical Director | HowHow Rehearsal" },
    { year: "2026", zh: "2026 39&You - gift from the future｜硬體統籌／策劃｜ボカロ虛擬歌姬交流會", en: "2026 39&You - gift from the future | Hardware Director / Planning | Vocaloid Virtual Singer Exchange" },
    { year: "2025", zh: "2025 39&You - gift from the future｜硬體統籌／策劃｜ボカロ虛擬歌姬交流會", en: "2025 39&You - gift from the future | Hardware Director / Planning | Vocaloid Virtual Singer Exchange" },
    { year: "2024", zh: "2024 39&You - gift from the future｜硬體統籌／策劃｜ボカロ虛擬歌姬交流會", en: "2024 39&You - gift from the future | Hardware Director / Planning | Vocaloid Virtual Singer Exchange" },
    { year: "2024", zh: "Pulima 藝術節｜燈光技術指導｜Pulima", en: "Pulima Festival | Lighting Technical Director | Pulima" },
    { year: "2024", zh: "跳島舞蹈節｜燈光技術指導｜Jumping Islands", en: "Jumping Islands Festival | Lighting Technical Director | Jumping Islands" },
    { year: "2023", zh: "台灣設計展閉幕式｜燈光音響統籌｜新北市", en: "Taiwan Design Expo Closing | Lighting & Audio Director | New Taipei City" },

    // Others
    { year: "2026", zh: "全國插畫徵集－2026台灣VC文化賞－【旅途】畫廊策展｜台灣VC文化賞", en: "National Illustration Open Call – 2026 Taiwan VC Art Award – 'Journey' | Curator | VC Art Award" },
  ];

  const filteredProjects = projects;

  const current = filteredProjects[activeProject] || filteredProjects[0];
  const c = copy[lang];
  const currentImages = current?.images || [];
  const currentHeroImage = currentImages[activeImage] || currentImages[0];

  useEffect(() => {
    setActiveImage(0);
  }, [activeProject]);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-neutral-900">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-b border-black/10 px-6 py-8 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-8 lg:py-10">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-2xl font-semibold tracking-tight">{c.name}</p>
                  <p className="mt-2 max-w-[14rem] text-sm leading-6 text-neutral-600">
                    {c.role}
                  </p>
                </div>
                <button
                  onClick={() => setLang(lang === "zh" ? "en" : "zh")}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-black/20 hover:bg-neutral-50"
                >
                  <GlobeIcon className="h-3.5 w-3.5" />
                  {lang === "zh" ? "EN" : "中文"}
                </button>
              </div>

              <div className="mt-10 space-y-3 text-sm text-neutral-600">
                <button className="block transition hover:text-black" onClick={() => scrollToId("about")}>
                  {c.navAbout}
                </button>
                <button className="block transition hover:text-black" onClick={() => scrollToId("works")}>
                  {c.navWorks}
                </button>
                <button className="block transition hover:text-black" onClick={() => scrollToId("resume")}>
                  {c.navResume}
                </button>
                <button className="block transition hover:text-black" onClick={() => scrollToId("services")}>
                  {c.navServices}
                </button>
                <button className="block transition hover:text-black" onClick={() => scrollToId("contact")}>
                  {c.navContact}
                </button>
              </div>
            </div>

            <div className="mt-12 space-y-4 text-sm text-neutral-600 lg:mt-0">
              <p className="leading-7">{c.openFor}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="mailto:domingocs007@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-neutral-800 transition hover:border-black/20"
                >
                  <MailIcon className="h-4 w-4" />
                  Email
                </a>
                <a
                  href="https://www.instagram.com/_ami_design10/"
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-neutral-800 transition hover:border-black/20"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </aside>

        <main className="px-6 py-10 md:px-10 lg:px-14 lg:py-12">
          <section id="about" className="border-b border-black/10 pb-14 md:pb-20">
            
            <div className="max-w-4xl">
              <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">
                Portfolio / {c.profile}
              </p>
              <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
                    {c.nameEn}
                  </h1>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-600 md:text-lg">
                    {c.intro}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-14 md:py-20">
            <div className="max-w-5xl grid gap-10 md:grid-cols-[0.9fr_1.1fr] items-start">
              <div className="overflow-hidden rounded-[24px] border border-black/10 bg-neutral-100">
                <div className="aspect-[4/5] w-full">
                  <img
                    src="/mnt/data/IMG_9810.JPG"
                    alt="About portrait"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">
                  {c.navAbout}
                </p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                  {lang === "zh" ? "關於我" : "About Me"}
                </h2>
                <p className="mt-6 text-base leading-8 text-neutral-600">
                  {lang === "zh"
                    ? "工作內容橫跨劇場、展覽與大型活動現場，關注的是如何讓當代符號的語彙在作品中被解讀與感受到。設計不只是形式，而是一種結構：包含空間、時間、技術與人的關係。透過燈光、空間與現場節奏的整合，讓作品在不同尺度的場域中都能被感受並且感動。"
                    : "My work operates across theatre, exhibitions, and large-scale events, focusing on how abstract creative ideas can be realized within real-world constraints. Design is not only form, but structure — involving space, time, technology, and human interaction. Through the integration of lighting, spatial systems, and on-site rhythm, I shape experiences that can be precisely executed and perceived across different scales."}
                </p>
              </div>
            </div>
          </section>

          <section id="works" className="py-14 md:py-20">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">
                  {c.selectedWorks}
                </p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">{c.archive}</h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-neutral-500">
                {lang === "zh"
                  ? "以索引式方式整理作品，讓合作方可以快速閱讀你的類型、年份與職務，並在右側聚焦查看個別專案內容。"
                  : "An archive-style structure makes it easy for collaborators to scan categories, years, and roles while focusing on one project at a time."}
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.3fr]">
              <div className="rounded-[28px] border border-black/10 bg-white/70 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.03)] backdrop-blur">
                {filteredProjects.map((project, index) => {
                  const isActive = index === activeProject;
                  return (
                    <button
                      key={project.id}
                      onClick={() => setActiveProject(index)}
                      className={`flex w-full items-start justify-between rounded-[22px] px-4 py-4 text-left transition ${
                        isActive ? "bg-neutral-900 text-white" : "hover:bg-black/[0.03]"
                      }`}
                    >
                      <div>
                        <p className={`text-xs uppercase tracking-[0.22em] ${isActive ? "text-white/60" : "text-neutral-400"}`}>
                          {project.category[lang]}
                        </p>
                        <h3 className="mt-2 text-base font-medium md:text-lg">{project.title[lang]}</h3>
                        <p className={`mt-2 text-sm ${isActive ? "text-white/75" : "text-neutral-500"}`}>
                          {project.role[lang]}
                        </p>
                      </div>
                      <span className={`text-sm ${isActive ? "text-white/60" : "text-neutral-400"}`}>
                        {project.year}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[32px] border border-black/10 bg-white p-6 shadow-[0_18px_40px_rgba(0,0,0,0.04)] md:p-8">
                <div className="overflow-hidden rounded-[28px] border border-black/10 bg-neutral-100">
                  <div className="relative aspect-[16/10] w-full bg-neutral-200">
                    {currentHeroImage ? (
                      <img
                        src={currentHeroImage.src}
                        alt={currentHeroImage.alt[lang]}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent p-6 md:p-8">
                      <div className="flex items-end justify-between gap-6">
                        <div>
                          <p className="text-xs uppercase tracking-[0.28em] text-white/70">
                            {current.category[lang]}
                          </p>
                          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                            {current.title[lang]}
                          </h3>
                        </div>
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur">
                          {current.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-black/10 bg-white px-4 py-4 md:px-5">
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">{c.gallery}</p>
                      <p className="text-xs text-neutral-400">{c.imageNote}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-3 md:grid-cols-4">
                      {currentImages.map((image, index) => {
                        const isSelected = index === activeImage;
                        return (
                          <button
                            key={`${current.id}-image-${index}`}
                            onClick={() => setActiveImage(index)}
                            className={`overflow-hidden rounded-2xl border transition ${
                              isSelected ? "border-neutral-900 ring-1 ring-neutral-900" : "border-black/10 hover:border-black/25"
                            }`}
                          >
                            <div className="aspect-[4/3] w-full bg-neutral-100">
                              <img src={image.src} alt={image.alt[lang]} className="h-full w-full object-cover" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">{c.overview}</p>
                    <p className="mt-3 text-[15px] leading-8 text-neutral-600 md:text-base">
                      {current.description[lang]}
                    </p>
                  </div>

                  <div className="space-y-4 rounded-[24px] border border-black/10 bg-[#faf9f5] p-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">{c.year}</p>
                      <p className="mt-2 text-sm text-neutral-700">{current.year}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">{c.credits}</p>
                      <p className="mt-2 text-sm leading-7 text-neutral-700">{current.role[lang]}</p>
                    </div>
                    {current.client && (
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">{lang === "zh" ? "合作單位" : "Client"}</p>
                        <p className="mt-2 text-sm leading-7 text-neutral-700">{current.client[lang]}</p>
                      </div>
                    )}
                    <button className="inline-flex items-center gap-2 text-sm text-neutral-800 transition hover:gap-3">
                      <ArrowUpRightIcon className="h-4 w-4" />
                      {lang === "zh" ? "可延伸為完整專案頁" : "Extend into full project page"}
                    </button>
                    <p className="text-xs leading-6 text-neutral-400">{c.imageGuide}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="resume" className="border-t border-black/10 py-14 md:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">
                  {c.experience}
                </p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">CV / Resume</h2>
                <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-500">{c.resumeNote}</p>
              </div>

              <div className="rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] md:p-8">
                <div className="space-y-5">
                  {resume.map((item, i) => (
                    <div
                      key={`${item.year}-${i}`}
                      className="flex flex-col gap-2 border-b border-black/8 pb-5 last:border-b-0 last:pb-0 md:flex-row md:items-start md:justify-between"
                    >
                      <div className="pr-4 text-[15px] leading-7 text-neutral-700">{item[lang]}</div>
                      <div className="shrink-0 text-sm text-neutral-400">{item.year}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-black/10 pt-6">
                  <button className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm text-neutral-800 transition hover:border-black/20">
                    <FileTextIcon className="h-4 w-4" />
                    {lang === "zh" ? "可加 PDF 履歷下載" : "Add downloadable CV PDF"}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section id="services" className="border-t border-black/10 py-14 md:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">{c.services}</p>
                <h2 className="mt-3 text-2xl font-semibold md:text-3xl">
                  {lang === "zh" ? "合作項目" : "Ways to Work Together"}
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {c.servicesList.map((item) => (
                  <div
                    key={item}
                    className="rounded-[24px] border border-black/10 bg-white px-5 py-5 text-sm leading-7 text-neutral-700 shadow-[0_8px_24px_rgba(0,0,0,0.02)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="border-t border-black/10 py-14 md:py-20">
            <div className="rounded-[32px] border border-black/10 bg-neutral-900 px-6 py-8 text-white md:px-8 md:py-10">
              <p className="text-xs uppercase tracking-[0.28em] text-white/45">{c.contact}</p>
              <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    {lang === "zh" ? "讓作品直接被看見，也能被理解。" : "Let the work be seen — and clearly understood."}
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-8 text-white/70 md:text-base">
                    {c.contactText}
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href="mailto:domingocs007@gmail.com"
                    className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm transition hover:bg-white/10"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MailIcon className="h-4 w-4" />
                      domingocs007@gmail.com
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/_ami_design10/"
                    className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm transition hover:bg-white/10"
                  >
                    <span className="inline-flex items-center gap-2">
                      <InstagramIcon className="h-4 w-4" />
                      Instagram Portfolio
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
