/* XL-001 彗星 UNOFFICIAL OBSERVATION ARCHIVE — メインスクリプト */

/* ---------- メインビジュアルの彗星 ---------- */
(function heroSky() {
  const canvas = document.getElementById("hero-sky");
  const hero = canvas && canvas.parentElement;
  if (!canvas || !window.CometSky) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sky = null, start = performance.now(), visible = true, raf = 0;

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(window.innerWidth * dpr);
    const h = Math.round(hero.offsetHeight * dpr);
    if (w < 2 || h < 2) return;
    canvas.width = w; canvas.height = h;
    sky = CometSky.create(canvas, { color: "#A9C8FF", seed: 5, loop: 20, mode: "hero" });
    sky.draw(reduce ? 10 : (performance.now() - start) / 1000);
    canvas.classList.add("is-ready");
  }
  function tick(now) {
    raf = 0;
    if (!visible || document.hidden || !sky) return;
    sky.draw((now - start) / 1000);
    raf = requestAnimationFrame(tick);
  }
  function kick() { if (!reduce && !raf) raf = requestAnimationFrame(tick); }

  build();
  kick();
  let rt = 0, lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - lastW) < 2 && sky) return; // スマホのアドレスバー伸縮では作り直さない
    clearTimeout(rt);
    rt = setTimeout(() => { lastW = window.innerWidth; build(); kick(); }, 250);
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible) kick();
    }).observe(hero);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
})();

/* =========================================================
   メンバーデータ
   ・日本語は desc / supportItem に、他言語は i18n に記入
   ・イラストができたら portraitSrc に "assets/xxx.png" を指定
========================================================= */
const membersData = [
  {
    enName: "KK",
    jpName: "キキ",
    portraitSrc: "", // イラストができたら "assets/kk.png" を指定
    emblemColor: "#8FD3FF",
    fanmark: "",
    supportItem: "ペンライト",
    role: "ABSOLUTE CENTER & ACE",
    tiktokId: "lily494494",
    tiktokLabel: "kk✨ (@lily494494)",
    isPrivate: false,
    featuredVideoUrl: "https://vt.tiktok.com/ZSsR5yQ14/",
    featuredVideoId: "7708492150375222546",
    videoTitle: "kisskiss",
    desc: "24歳・絶対的センター＆エース。鍛え抜かれた筋肉質なスタイルと圧倒的なダンススキルを持ち、常にセンターでチームを牽引。カメラの目の前まで迫る強烈なファンサービスが持ち味。",
    i18n: {
      en: {
        supportItem: "Light stick",
        desc: "24 years old, the absolute center and ace. With a toned, muscular build and overwhelming dance skills, he always leads the team from the center. His signature is intense fan service, coming right up to the camera."
      },
      zh: {
        supportItem: "荧光棒",
        desc: "24岁，绝对C位兼王牌。拥有锻炼有素的肌肉身材和压倒性的舞蹈实力，始终站在中心带领团队。招牌是贴近镜头的强烈饭撒。"
      },
      fil: {
        supportItem: "Light stick",
        desc: "24 taong gulang, ang absolute center at ace. May matipunong pangangatawan at napakahusay sumayaw, lagi niyang pinangungunahan ang grupo mula sa gitna. Signature niya ang matinding fan service, lumalapit hanggang sa harap mismo ng camera."
      }
    }
  },
  {
    enName: "KOUKI",
    jpName: "航希",
    portraitSrc: "", // イラストができたら "assets/kouki.png" を指定
    emblemColor: "#7FE3D2",
    fanmark: "",
    supportItem: "GGステッカー",
    role: "SHORT JACKET & DIMPLE",
    tiktokId: "user7147800481962",
    tiktokLabel: "航希 (@user7147800481962)",
    isPrivate: false,
    featuredVideoUrl: "",
    featuredVideoId: "7716614051521989889",
    videoTitle: "もし心が天秤なら、私は全てをあなたに傾ける#白发 #侧颜",
    desc: "ショート丈ジャケットがよく似合うスタイリッシュな着こなしとかわいいえくぼが魅力。配信終盤まで落ちないスタミナと情熱で盛り上げる。",
    i18n: {
      en: {
        supportItem: "GG sticker",
        desc: "His charm is his stylish look (short jackets suit him perfectly) and his cute dimples. His stamina and passion keep the energy up right to the end of the stream."
      },
      zh: {
        supportItem: "GG贴纸",
        desc: "非常适合短款夹克，穿搭时髦，还有可爱的酒窝。直到直播尾声都不掉电的体力和热情能把气氛带到最高。"
      },
      fil: {
        supportItem: "GG sticker",
        desc: "Bagay na bagay sa kanya ang short jacket at stylish siyang manamit, dagdag pa ang cute niyang dimples. Hanggang dulo ng stream, buhay pa rin ang stamina at passion niya."
      }
    }
  },
  {
    enName: "KAZUKI",
    jpName: "和希",
    portraitSrc: "", // イラストができたら "assets/kazuki.png" を指定
    emblemColor: "#F5B8DA",
    fanmark: "",
    supportItem: "ショートケーキ",
    role: "SINCERE PERFORMER",
    tiktokId: "tyleryu949048",
    tiktokLabel: "かずき(和希) (@tyleryu949048)",
    isPrivate: true,
    featuredVideoUrl: "",
    featuredVideoId: "",
    videoTitle: "",
    desc: "ステージで見せる端正なダンスが魅力の努力家。バイクを愛し、コメント一つひとつにも真摯に答える誠実な青年。",
    i18n: {
      en: {
        supportItem: "Strawberry shortcake",
        desc: "A hard worker whose charm is his neat, polished dancing on stage. He loves motorcycles and is a sincere young man who answers every comment with care."
      },
      zh: {
        supportItem: "草莓奶油蛋糕",
        desc: "舞台上端正的舞姿是这位努力家的魅力。他热爱摩托车，会认真回应每一条评论，是个真诚的青年。"
      },
      fil: {
        supportItem: "Strawberry shortcake",
        desc: "Masipag siya, at ang charm niya ay ang maayos at pulidong sayaw niya sa stage. Mahilig siya sa motorsiklo at sinserong sinasagot ang bawat comment."
      }
    }
  },
  {
    enName: "MIO",
    jpName: "澪",
    portraitSrc: "", // イラストができたら "assets/mio.png" を指定
    emblemColor: "#CDEBFF",
    fanmark: "☁️",
    supportItem: "アイスクリーム",
    role: "TALL & GENTLE CHARM",
    tiktokId: "cunjietk04",
    tiktokLabel: "みお☁️ (@cunjietk04)",
    isPrivate: false,
    featuredVideoUrl: "https://vt.tiktok.com/ZSsR5XgDG/",
    featuredVideoId: "7710560142550420756",
    videoTitle: "横顔！",
    desc: "長身スタイルと洗練されたルックスが印象的。右腕に驚くほどのタトゥーを入れているけれど、とても優しい人柄とのギャップが魅力。",
    i18n: {
      en: {
        supportItem: "Ice cream",
        desc: "Tall, with refined, striking looks. He has an impressive tattoo on his right arm, yet his very gentle personality makes for a charming contrast."
      },
      zh: {
        supportItem: "冰淇淋",
        desc: "高挑身材与精致外貌令人印象深刻。右臂有着惊人的纹身，性格却非常温柔，这种反差就是他的魅力。"
      },
      fil: {
        supportItem: "Ice cream",
        desc: "Matangkad at may pino at kapansin-pansing itsura. May kahanga-hangang tattoo sa kanang braso, pero napakabait niya, at iyan ang nakakaakit na contrast."
      }
    }
  },
  {
    enName: "AME",
    jpName: "雨",
    portraitSrc: "", // イラストができたら "assets/ame.png" を指定
    emblemColor: "#C8B5FF",
    fanmark: "【🌧️🍭】",
    supportItem: "ラブレター",
    role: "COOL & SWEET",
    tiktokId: "gallechiy5w",
    tiktokLabel: "⭐あめ雨宸，🍭 (@gallechiy5w)",
    isPrivate: false,
    featuredVideoUrl: "",
    featuredVideoId: "7713159514786237717",
    videoTitle: "谢谢，⭐#感谢遇见，🙂",
    desc: "洗練されたシルエットと繊細な表現力、そしてふとした瞬間に見せる甘い笑顔のギャップが魅力。素直で誠実な人柄や料理上手な一面も人気。",
    i18n: {
      en: {
        supportItem: "Love letter",
        desc: "His charm is the contrast between a refined silhouette and delicate expressiveness, and the sweet smile he flashes in unguarded moments. He's also popular for his honest, sincere personality and his cooking skills."
      },
      zh: {
        supportItem: "情书",
        desc: "精致的身形与细腻的表现力，加上不经意间露出的甜美笑容，反差感十足。坦率真诚的性格和擅长做饭的一面也很受欢迎。"
      },
      fil: {
        supportItem: "Love letter",
        desc: "Ang charm niya ay ang contrast ng pino niyang silhouette at maselang ekspresyon, at ng matamis na ngiti na bigla niyang naipapakita. Sikat din siya dahil sa tapat at sinserong ugali at sa husay niyang magluto."
      }
    }
  },
  {
    enName: "NORI",
    jpName: "奕辰",
    portraitSrc: "", // イラストができたら "assets/nori.png" を指定
    emblemColor: "#FF9C9C",
    fanmark: "",
    supportItem: "子猫のステッカー",
    role: "TALL & FRIENDLY",
    tiktokId: "jeannpfldlq",
    tiktokLabel: "奕辰 のり (@jeannpfldlq)",
    isPrivate: false,
    featuredVideoUrl: "",
    featuredVideoId: "7716222095008484629",
    videoTitle: "きらきらな時間になりますように#fyp",
    desc: "2001年生まれ、身長183cmの長身メンバー。「のりと呼んでください」と日本のファンに自分から歩み寄ってくれる、親しみやすさが魅力。子猫のステッカーは、のりのしるし。",
    i18n: {
      en: {
        supportItem: "Kitten sticker",
        desc: "Born in 2001 and 183 cm tall. His charm is how approachable he is, reaching out to Japanese fans himself with \"Please call me Nori.\" The kitten sticker is his signature."
      },
      zh: {
        supportItem: "小猫贴纸",
        desc: "2001年出生，身高183cm的高个子成员。主动对日本粉丝说「可以叫我のり（Nori）」，亲切感十足。小猫贴纸就是他的专属标志。"
      },
      fil: {
        supportItem: "Kitten sticker",
        desc: "Ipinanganak noong 2001 at 183 cm ang taas. Ang charm niya ay ang pagiging madaling lapitan, siya mismo ang lumalapit sa mga Japanese fan at nagsasabing \"Tawagin n'yo akong Nori.\" Ang kitten sticker ang kanyang tanda."
      }
    }
  },
  {
    enName: "FUMI",
    jpName: "ふみ",
    portraitSrc: "", // イラストができたら "assets/fumi.png" を指定
    emblemColor: "#E8D3A6",
    fanmark: "",
    supportItem: "", // 応援アイテムが分かったら記入
    role: "HUMBLE NEWCOMER",
    tiktokId: "aki18710",
    tiktokLabel: "ふみ (@aki18710)",
    isPrivate: false,
    featuredVideoUrl: "",
    featuredVideoId: "7716541364862864647",
    videoTitle: "#怪盜基德",
    desc: "「ごく普通の新人配信者です」と控えめに自己紹介する、素直さが魅力の新メンバー。怪盗キッドに扮した動画など、遊び心のある一面も見せてくれる。",
    i18n: {
      en: {
        desc: "A new member whose charm is his honesty, modestly introducing himself as \"just an ordinary new streamer.\" He also shows a playful side, like his video dressed as Kaito Kid."
      },
      zh: {
        desc: "谦虚地自我介绍说「我只是一个普通的新人主播」，坦率真诚是他的魅力。还会扮成怪盗基德拍视频，展现出调皮可爱的一面。"
      },
      fil: {
        desc: "Bagong member na ang charm ay ang pagiging tapat, mapagpakumbaba niyang ipinakikilala ang sarili bilang \"isang ordinaryong bagong streamer lang.\" Ipinapakita rin niya ang mapaglarong side, gaya ng video niya bilang si Kaito Kid."
      }
    }
  }
];

/* おすすめ動画（FEATURED）：入れ替えるときは videoId と title を変更 */
const FEATURED_VIDEO = {
  videoId: "7698433406014721293",
  title: "Wait for it 😉"
};

/* 応援フレーズ（cn をコピー。下段に各言語の意味を表示） */
const phrasesData = [
  { cn: "晚上好！从日本来应援你们✨", jp: "こんばんは！日本から応援しています✨", en: "Good evening! Cheering for you all from Japan ✨", fil: "Magandang gabi! Sumusuporta kami mula sa Japan ✨" },
  { cn: "跳舞太帅了！！", jp: "ダンスがすごくかっこいいです！！", en: "Your dancing is so cool!!", fil: "Ang galing ninyong sumayaw!!" },
  { cn: "和希加油！一直在支持你🤍", jp: "和希がんばれ！ずっと応援してるよ🤍", en: "Go Kazuki! Always supporting you 🤍", fil: "Kaya mo 'yan, Kazuki! Lagi kitang sinusuportahan 🤍" },
  { cn: "KK好帅！舞台魅力满分🔥", jp: "キキかっこいい！ステージの魅力満点🔥", en: "KK is so cool! Full marks for stage presence 🔥", fil: "Ang astig ni KK! Perfect ang stage presence 🔥" },
  { cn: "辛苦了，注意休息哦！", jp: "お疲れさま、ゆっくり休んでね！", en: "Thanks for your hard work, get some rest!", fil: "Salamat sa pagod niyo, magpahinga kayo ha!" }
];

/* =========================================================
   翻訳辞書（日本語はHTMLの文章をそのまま使用）
========================================================= */
const LANGS = ["ja", "en", "zh", "fil"];
const HTML_LANG = { ja: "ja", en: "en", zh: "zh-CN", fil: "fil" };

const I18N = {
  ja: {
    supportItemLabel: "応援アイテム：",
    profilePending: "プロフィールは準備中です。",
    pickupCaption: (n, t) => n + " のピックアップTikTok動画" + t,
    embedPrompt: (n) => n + " のおすすめ動画をTikTokでチェック！フォロー＆いいねで応援しよう✨",
    playBtn: (n) => "▶ " + n + " のピックアップ動画を再生",
    accessCaption: "配信アカウント（10,000フォロワー目標）へのアクセス",
    privateMsg: (n) => n + " の個人アカウントは非公開設定です。応援は公式配信枠からご参加いただけます。",
    followMain: "まずは公式配信枠をフォローしてライブ配信をチェック！",
    viewMain: "公式配信枠 @sofiatori64 を見る",
    embedError: "この動画はサイト内で再生できませんでした。TikTokで直接ご覧ください。",
    openOnTikTok: "TikTokで見る",
    starAria: (n) => n + "を表示",
    emblemAria: (n) => n + "のエンブレム",
    mapAria: "7つ星マップ（メンバー選択）"
  },
  en: {
    supportItemLabel: "Support item: ",
    profilePending: "Profile coming soon.",
    pickupCaption: (n, t) => n + "'s pickup TikTok video" + t,
    embedPrompt: (n) => "Check out " + n + "'s recommended video on TikTok! Follow & like to show your support ✨",
    playBtn: (n) => "▶ Play " + n + "'s pickup video",
    accessCaption: "Go to the live account (goal: 10,000 followers)",
    privateMsg: (n) => n + "'s personal account is private. You can support him through the official live account.",
    followMain: "First, follow the official live account and catch the stream!",
    viewMain: "View official live account @sofiatori64",
    embedError: "This video couldn't be played on this site. Please watch it directly on TikTok.",
    openOnTikTok: "Watch on TikTok",
    starAria: (n) => "Show " + n,
    emblemAria: (n) => n + " emblem",
    mapAria: "Seven-star map (member select)",

    goal: "MISSION GOAL // 10,000 followers on the live TikTok account & growing support",
    subtitle: "An unofficial fan archive that observes and records seven trails of light racing through deep space",
    tlNote: "A rough guide to how a live stream flows. Use it as a reference for your first visit.",
    p1Title: "Center Dance",
    p1Desc: "The opening where everyone dances together. Send your favorite gifts to cheer them on. The watchword is <b class=\"em-strong\">combos first</b>.",
    p1Point: "What's a combo? Sending the same gift again and again. When you send in a row, \"×2\", \"×3\"... stack up on screen, so the excitement is visible at a glance. Lots of people tapping small gifts heats up the stream more than one expensive gift.",
    p2Title: "Trio Dance (Survival Round)",
    p2Desc: "Three members dance, and the top two by points collected in 2 minutes advance. If it reaches 1,000 points, the other two get a fun penalty game.",
    p2Point: "Want your favorite to survive? Go for combos in those crucial 2 minutes. If gifts are hard for you, cheer in the comments.",
    p3Title: "Road to the King Battle",
    p3Desc: "The top three advance to the King Battle.",
    p3Point: "This is where it's decided whether your favorite makes it to the King Battle. Push him forward with combos.",
    p4Title: "King Battle",
    p4Desc: "The showdown between the three who made it through, and the biggest highlight of the live.",
    p4Point: "Your favorite's big moment. Let's send the hottest cheers with everyone's combos.",
    p5Title: "Ending",
    p5Desc: "The closing dance and farewell, where they thank the fans who stayed until the end.",
    p5Point: "A simple \"辛苦了 (thanks for your hard work)\" is the best support of all.",
    tlFoot: "* This is a rough guide. The order and content may vary by stream.",
    featuredNote: "A hand-picked video we recommend.",
    terminalNote: "Cheer phrases you can paste straight into the live comments. Tap to copy.",
    schedTitle: "OBSERVATION SCHEDULE // Typical streaming hours",
    schedBody: "Live streams usually run around 17:00–19:00 and 21:30–24:00 Japan time (16:00–18:00 and 20:30–23:00 in China / the Philippines) on the main account (@sofiatori64) or the backup account (@xl0027788). Mondays are off. The current goal is 10,000 followers on the live account! They also respond warmly to greetings and comments in Japanese.",
    chargeTitle: "SUPPORT GUIDE // Save by recharging on the web",
    chargeBody: "Recharging coins through TikTok's official website instead of buying them directly in the app keeps fees down, so you can send gifts for about 25 to 30% less.",
    chargeLink: "Open TikTok's official web recharge page ↗",
    careLead: "To you, <span class=\"nowrap\">if cheering has started to hurt.</span>",
    careP1: "On the other side of the screen, expensive gifts fly one after another. Seeing that, you may feel small, thinking \"I'm not doing anything,\" or have nights when you think, \"Sorry I can't support you more.\" Or you may realize you've spent too much on gifts and your own life is getting harder.",
    careP2: "But please remember: <strong>support isn't something you carry alone. It's something we do together.</strong> Just as seven stars, each shining in its own place, become one constellation, a live stream shines only when everyone is there: those who send gifts, those who liven up the comments, those who tap likes every day, and those who simply come to watch.",
    careP3: "How much you care isn't measured in money. <strong>Keeping your life and your heart well is the greatest strength for supporting them for a long time.</strong>",
    c1Title: "Support that costs nothing",
    c1Text: "Come to the stream, comment, tap the screen to send likes, follow and share. Each one grows stronger the more people join in.",
    c2Title: "Set a fan budget first",
    c2Text: "Set aside living costs like rent and food first, then decide a monthly limit from what's left. Once you hit it, cheering in the comments for the rest of the month is totally fine.",
    c3Title: "No need to compare",
    c3Text: "Other people's gift amounts reflect their own situation and pace. Your support can go at your own pace.",
    c4Title: "It's okay to rest",
    c4Text: "Taking days off from watching doesn't erase your support. Step back a little, and come back when you feel better.",
    promptHead: "And if it really gets hard.",
    promptSteps: "Copy the prompt below, paste it into Gemini, write freely how you feel under \"How I feel right now\" at the end, and send it. It will help you sort out your feelings and find ways to support without overdoing it.",
    prompt: "I support a TikTok live-streaming dance group. Lately, supporting them has started to feel hard.\n\n[What feels hard]\n- When I see people sending expensive gifts, I feel inferior and guilty that I can't do the same\n- I've spent too much on gifts and my life is getting tight (or I'm worried it will)\n\nPlease be on my side and help me with the following:\n\n1. First, listen to my feelings without judging me, and accept them.\n2. Ask me questions and help me figure out what's hurting me most right now.\n3. Think with me about ways to support that don't cost money (watching the stream, commenting, liking, following, sharing, etc.).\n4. Suggest how to set a realistic \"fan budget,\" after setting aside living costs like rent and food first.\n5. Gently remind me that support isn't something to carry alone. It's something we do together.\n\nIf my money problems seem serious, or my distress seems to have lasted a long time, please gently encourage me to talk to someone close to me or a professional support service.\n\nHow I feel right now:\n(Write freely here)",
    geminiBtn: "Open Gemini",
    careHelp: "Talking to AI is not a substitute for a professional. If you're struggling with debt or payments, or your distress continues, please reach out to public support services or someone close to you. (In Japan: <b>Consumer Hotline 188</b>, <b>Mental Health Counseling Dial 0570-064-556</b>.)",
    disclaimer: "【DISCLAIMER】<br>This site is a completely unofficial fan archive made by an individual creator in Japan and has no connection whatsoever with the agency, operating company, or the members themselves. To respect copyright and platform rules, we do not repost official images or stream screenshots."
  },
  zh: {
    supportItemLabel: "应援道具：",
    profilePending: "个人资料准备中。",
    pickupCaption: (n, t) => n + " 的精选TikTok视频" + t,
    embedPrompt: (n) => "去TikTok看看" + n + "的推荐视频！关注＋点赞来应援吧✨",
    playBtn: (n) => "▶ 播放" + n + "的精选视频",
    accessCaption: "前往直播账号（目标：10,000粉丝）",
    privateMsg: (n) => n + "的个人账号为私密状态。可以在官方直播间参与应援。",
    followMain: "先关注官方直播间，来看直播吧！",
    viewMain: "查看官方直播间 @sofiatori64",
    embedError: "该视频无法在本站播放，请直接在TikTok观看。",
    openOnTikTok: "在TikTok观看",
    starAria: (n) => "显示" + n,
    emblemAria: (n) => n + "的徽章",
    mapAria: "七星地图（选择成员）",

    goal: "MISSION GOAL // 直播TikTok账号冲刺10,000粉丝＆扩大应援",
    subtitle: "观测并记录划过深空的七道光迹的非官方粉丝档案",
    tlNote: "直播的大致流程，第一次进直播间时可以参考。",
    p1Title: "C位舞",
    p1Desc: "全员一起跳的开场。送出喜欢的礼物来应援吧。口号是<b class=\"em-strong\">连击优先</b>！",
    p1Point: "什么是连击？就是连续送同一个礼物。连续送出时，画面上会叠加显示「×2」「×3」…，热度一目了然。比起送一次高额礼物，大家一起连发小礼物更能炒热直播间。",
    p2Title: "三人舞（晋级赛）",
    p2Desc: "三人一起跳，2分钟内积分前两名晋级。达到1000分时，另外两人要接受有趣的惩罚游戏。",
    p2Point: "想让本命晋级，就在关键的2分钟里连击吧。送礼物有困难的话，就用评论来加油。",
    p3Title: "晋级王者战",
    p3Desc: "前三名进入王者战。",
    p3Point: "本命能否进入王者战就看这里。用连击助他一臂之力吧。",
    p4Title: "王者战",
    p4Desc: "由晋级的三人展开的决战，是整场直播最燃的时刻。",
    p4Point: "本命的关键一战。用大家的连击送上最热烈的应援吧。",
    p5Title: "结尾",
    p5Desc: "压轴舞蹈和告别，向看到最后的粉丝表达感谢。",
    p5Point: "一句「辛苦了」就是最好的应援。",
    tlFoot: "※ 仅供参考，顺序和内容可能因直播而异。",
    featuredNote: "精选推荐视频。",
    terminalNote: "可以直接粘贴到直播评论区的应援短句。点击即可复制。",
    schedTitle: "OBSERVATION SCHEDULE // 直播时间参考",
    schedBody: "通常在日本时间17:00〜19:00和21:30〜24:00左右（北京时间16:00〜18:00和20:30〜23:00）于主账号（@sofiatori64）或备用账号（@xl0027788）进行直播，周一休息。当前目标是直播账号达到10,000粉丝！他们也会真诚回应日语问候和评论。",
    chargeTitle: "SUPPORT GUIDE // 网页版充值更划算",
    chargeBody: "比起在TikTok App内直接购买金币，通过官方网页版充值手续费更低，送应援礼物可以便宜约25〜30%。",
    chargeLink: "打开TikTok官方网页充值页面 ↗",
    careLead: "致应援<span class=\"nowrap\">变得辛苦的你。</span>",
    careP1: "屏幕那头，高额礼物一个接一个地飞过。看着这些，也许你会觉得「自己什么都没做到」而感到自卑，或在某些夜晚想着「没能好好应援，对不起」。也可能有人不知不觉在礼物上花了太多钱，自己的生活变得拮据。",
    careP2: "但请记住：<strong>应援不是一个人扛下来的事，而是大家一起完成的</strong>。就像七颗星在各自的位置发光，才汇成一个星座一样，送礼物的人、在评论区炒热气氛的人、每天点赞的人、来看直播的人，所有人在一起，直播才会闪耀。",
    careP3: "应援心意的大小，不由金额决定。<strong>你的生活和内心保持健康，才是长久应援下去的最大力量</strong>。",
    c1Title: "零花费也能应援",
    c1Text: "来直播间、发评论、点屏幕送赞、关注和分享。人越多，力量越大。",
    c2Title: "先定好「追星预算」",
    c2Text: "先留出房租、伙食费等生活费，再用剩下的钱决定每月上限。达到上限后，那个月用评论应援就好。",
    c3Title: "不必和别人比较",
    c3Text: "别人送礼的金额，是他们自己的情况和节奏。你的应援，按你自己的节奏就好。",
    c4Title: "累了就休息",
    c4Text: "就算有不看直播的日子，应援的心意也不会消失。暂时离开一下，等恢复精神了再回来吧。",
    promptHead: "如果真的很难受了。",
    promptSteps: "复制下面的提示词，粘贴到Gemini中，在最后的「我现在的心情」里自由写下你的想法后发送。它会帮你整理情绪，一起思考不勉强自己的应援方式。",
    prompt: "我在支持一个TikTok直播舞蹈团体。最近，应援这件事让我感到有点辛苦。\n\n【让我难受的事】\n・看到别人送高额礼物，会因为自己送不起而感到自卑和愧疚\n・在礼物上花了太多钱，生活变得拮据（或担心会变成这样）\n\n请你站在我这边，帮我做以下几件事：\n\n1. 首先，不要否定我，倾听并接纳我的感受。\n2. 通过提问，和我一起整理我现在最难受的是什么。\n3. 和我一起想想不花钱也能应援的方式（来看直播、评论、点赞、关注、分享等）。\n4. 在先留出房租、伙食费等生活费的前提下，建议我如何制定不勉强的「追星预算」。\n5. 温柔地提醒我：应援不是一个人扛的事，而是大家一起完成的。\n\n如果我的经济问题看起来很严重，或者难受的情绪持续了很久，请温柔地建议我向身边的人或专业的咨询机构求助。\n\n我现在的心情：\n（请在这里自由书写）",
    geminiBtn: "打开Gemini",
    careHelp: "AI咨询不能代替专业人士。如果被债务或付款问题困扰，或难受的情绪一直持续，请向公共咨询机构或身边的人求助。（日本：<b>消费者热线188</b>、<b>心理健康咨询统一专线0570-064-556</b>）",
    disclaimer: "【免责声明 / DISCLAIMER】<br>本站是由日本个人创作者制作的完全非官方粉丝档案，与所属公司、运营公司及成员本人均无任何关系。为遵守著作权及平台规则，本站不转载官方图片或直播截图。"
  },
  fil: {
    supportItemLabel: "Support item: ",
    profilePending: "Paparating pa ang profile.",
    pickupCaption: (n, t) => "Pickup TikTok video ni " + n + t,
    embedPrompt: (n) => "Panoorin ang recommended video ni " + n + " sa TikTok! Mag-follow at mag-like para sumuporta ✨",
    playBtn: (n) => "▶ I-play ang pickup video ni " + n,
    accessCaption: "Puntahan ang live account (goal: 10,000 followers)",
    privateMsg: (n) => "Naka-private ang personal account ni " + n + ". Maaari kang sumuporta sa official live account.",
    followMain: "I-follow muna ang official live account at abangan ang live!",
    viewMain: "Tingnan ang official live account @sofiatori64",
    embedError: "Hindi ma-play ang video na ito sa site. Panoorin ito nang direkta sa TikTok.",
    openOnTikTok: "Panoorin sa TikTok",
    starAria: (n) => "Ipakita si " + n,
    emblemAria: (n) => "Emblem ni " + n,
    mapAria: "Seven-star map (pumili ng member)",

    goal: "MISSION GOAL // 10,000 followers sa live TikTok account at mas maraming suporta",
    subtitle: "Isang unofficial fan archive na nagmamasid at nagtatala sa pitong bakas ng liwanag na tumatawid sa malalim na kalawakan",
    tlNote: "Pangkalahatang daloy ng live stream. Gamitin bilang gabay sa unang pagpasok mo sa live.",
    p1Title: "Center Dance",
    p1Desc: "Ang opening kung saan sabay-sabay silang sumasayaw. Magpadala ng paborito mong gift para sumuporta. Ang motto: <b class=\"em-strong\">combo muna</b>.",
    p1Point: "Ano ang combo? Ito ay ang paulit-ulit na pagpapadala ng parehong gift. Kapag sunod-sunod, lalabas sa screen ang \"×2\", \"×3\"... kaya kitang-kita ang saya. Mas umiinit ang live kapag sabay-sabay nating pinapadala ang maliliit na gift kaysa isang mamahaling gift.",
    p2Title: "Trio Dance (Survival Round)",
    p2Desc: "Tatlo ang sasayaw, at ang top 2 sa puntos na nakolekta sa loob ng 2 minuto ang tutuloy. Kapag umabot sa 1,000 points, may nakakatuwang penalty game ang dalawa pa.",
    p2Point: "Gusto mong tumuloy ang bias mo? Mag-combo sa mahalagang 2 minuto. Kung mahirap ang gift, mag-cheer sa comments.",
    p3Title: "Daan patungong King Battle",
    p3Desc: "Ang top 3 ang aabante sa King Battle.",
    p3Point: "Dito malalaman kung makakapasok ang bias mo sa King Battle. Itulak siya gamit ang combo.",
    p4Title: "King Battle",
    p4Desc: "Ang huling laban ng tatlong nakaabante, at ang pinakamainit na bahagi ng live.",
    p4Point: "Ito ang malaking sandali ng bias mo. Ipadala natin ang pinakamainit na suporta sa sabay-sabay na combo.",
    p5Title: "Ending",
    p5Desc: "Ang closing dance at paalam, kung saan nagpapasalamat sila sa mga fan na nanood hanggang dulo.",
    p5Point: "Ang simpleng \"辛苦了 (salamat sa pagod niyo)\" ang pinakamagandang suporta.",
    tlFoot: "* Gabay lamang ito. Maaaring mag-iba ang ayos at nilalaman depende sa live.",
    featuredNote: "Isang piniling video na inirerekomenda namin.",
    terminalNote: "Mga cheer phrase na puwedeng i-paste diretso sa live comments. I-tap para kopyahin.",
    schedTitle: "OBSERVATION SCHEDULE // Karaniwang oras ng live",
    schedBody: "Karaniwang may live mga 17:00–19:00 at 21:30–24:00 Japan time (16:00–18:00 at 20:30–23:00 oras sa Pilipinas) sa main account (@sofiatori64) o sa backup account (@xl0027788). Walang live tuwing Lunes. Ang kasalukuyang goal ay 10,000 followers sa live account! Sinserong sumasagot din sila sa mga bati at comment sa Japanese.",
    chargeTitle: "SUPPORT GUIDE // Makatipid sa pag-recharge sa web",
    chargeBody: "Kaysa bumili ng coins direkta sa TikTok app, mas mababa ang fees kapag nag-recharge sa official website, kaya makakapagpadala ka ng gifts nang mga 25 hanggang 30% na mas mura.",
    chargeLink: "Buksan ang official web recharge page ng TikTok ↗",
    careLead: "Para sa iyo, <span class=\"nowrap\">kung bumibigat na ang pagsuporta.</span>",
    careP1: "Sa kabilang panig ng screen, sunod-sunod ang mamahaling gifts. Kapag nakikita mo iyon, baka maramdaman mong \"Wala akong naitutulong,\" o may mga gabing naiisip mong \"Sorry, hindi kita masuportahan nang higit pa.\" O baka napansin mong sobra na ang nagagastos mo sa gifts at humihirap na ang sarili mong buhay.",
    careP2: "Pero tandaan mo: <strong>ang pagsuporta ay hindi pasan mo nang mag-isa. Ginagawa natin ito nang sama-sama.</strong> Gaya ng pitong bituin na nagniningning sa kani-kanilang puwesto para maging isang constellation, nagniningning ang live dahil nandiyan ang lahat: ang nagpapadala ng gifts, ang nagpapasigla sa comments, ang nagla-like araw-araw, at ang simpleng nanonood.",
    careP3: "Hindi nasusukat sa pera ang laki ng pagmamahal mo. <strong>Ang pagiging maayos ng buhay at puso mo ang pinakamalaking lakas para makasuporta nang matagal.</strong>",
    c1Title: "Suportang walang gastos",
    c1Text: "Pumunta sa live, mag-comment, i-tap ang screen para mag-like, mag-follow at mag-share. Lumalakas ang bawat isa habang dumarami tayo.",
    c2Title: "Magtakda muna ng fan budget",
    c2Text: "Ilaan muna ang pambayad sa upa, pagkain at iba pang gastusin, saka magtakda ng buwanang limit mula sa matitira. Kapag naabot mo na, okay lang na mag-cheer sa comments sa natitirang bahagi ng buwan.",
    c3Title: "Hindi mo kailangang ikumpara",
    c3Text: "Ang halaga ng gifts ng iba ay ayon sa sarili nilang sitwasyon at bilis. Ang suporta mo, puwede sa sarili mong bilis.",
    c4Title: "Okay lang magpahinga",
    c4Text: "Kahit may mga araw na hindi ka manood, hindi nawawala ang suporta mo. Lumayo muna sandali, at bumalik kapag maayos ka na.",
    promptHead: "At kung talagang bumibigat na.",
    promptSteps: "Kopyahin ang prompt sa ibaba, i-paste sa Gemini, isulat nang malaya ang nararamdaman mo sa \"Ang nararamdaman ko ngayon\" sa dulo, at i-send. Tutulungan ka nitong ayusin ang iyong damdamin at mag-isip ng paraan ng pagsuporta nang hindi sumosobra.",
    prompt: "Sinusuportahan ko ang isang TikTok live-streaming dance group. Nitong mga nakaraan, medyo bumibigat na sa akin ang pagsuporta.\n\n[Ang mga nagpapabigat sa loob ko]\n- Kapag nakikita ko ang mga nagpapadala ng mamahaling gifts, nahihiya at nagi-guilty ako dahil hindi ko kayang gawin iyon\n- Sobra na ang nagastos ko sa gifts at humihirap na ang buhay ko (o nag-aalala akong mangyari iyon)\n\nPakiusap, kampihan mo ako at tulungan mo ako sa mga sumusunod:\n\n1. Una, pakinggan at tanggapin mo ang nararamdaman ko nang hindi ako hinuhusgahan.\n2. Magtanong ka at tulungan akong alamin kung ano ang pinakamabigat para sa akin ngayon.\n3. Mag-isip tayo ng mga paraan ng pagsuporta na walang gastos (panonood ng live, pag-comment, pag-like, pag-follow, pag-share, atbp.).\n4. Imungkahi kung paano magtakda ng makatotohanang \"fan budget,\" matapos munang ilaan ang pambayad sa upa, pagkain at iba pang gastusin.\n5. Ipaalala mo sa akin nang malumanay na ang pagsuporta ay hindi pasan nang mag-isa. Ginagawa ito nang sama-sama.\n\nKung mukhang seryoso ang problema ko sa pera, o kung matagal nang hindi nawawala ang bigat ng loob ko, malumanay mo akong hikayating kausapin ang isang malapit sa akin o isang propesyonal na serbisyo.\n\nAng nararamdaman ko ngayon:\n(Isulat dito nang malaya)",
    geminiBtn: "Buksan ang Gemini",
    careHelp: "Hindi kapalit ng propesyonal ang pakikipag-usap sa AI. Kung nahihirapan ka sa utang o bayarin, o hindi nawawala ang bigat ng loob mo, lumapit sa mga pampublikong serbisyo o sa taong malapit sa iyo. (Sa Japan: <b>Consumer Hotline 188</b>, <b>Mental Health Counseling Dial 0570-064-556</b>.)",
    disclaimer: "【DISCLAIMER】<br>Ang site na ito ay isang ganap na unofficial fan archive na gawa ng isang indibidwal na creator sa Japan, at walang anumang kaugnayan sa ahensya, operating company, o sa mga member mismo. Bilang paggalang sa copyright at mga patakaran, hindi kami nagre-repost ng official na larawan o screenshot ng live."
  }
};

/* HTMLに書かれている日本語を辞書に取り込む */
document.querySelectorAll("[data-i18n]").forEach(el => {
  I18N.ja[el.dataset.i18n] = el.textContent;
});
document.querySelectorAll("[data-i18n-html]").forEach(el => {
  I18N.ja[el.dataset.i18nHtml] = el.innerHTML;
});

let currentLang = "ja";
let currentIndex = 0;

function T(key) {
  const dict = I18N[currentLang] || I18N.ja;
  return (dict[key] !== undefined) ? dict[key] : I18N.ja[key];
}

function memberText(m, field) {
  if (currentLang !== "ja" && m.i18n && m.i18n[currentLang] && m.i18n[currentLang][field]) {
    return m.i18n[currentLang][field];
  }
  return m[field];
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- エンブレム（画像がないときのプロフィール表示） ---------- */
const EMBLEM_STARS = [[40,70],[130,48],[215,62],[300,88],[320,160],[450,174],[465,92]];

function buildEmblem(member, index) {
  const c = member.emblemColor || "#CDEBFF";
  const uid = "em" + index;
  const s = 0.25, ox = 35, oy = 122;
  const pts = EMBLEM_STARS.map(p => [ox + p[0] * s, oy + p[1] * s]);
  const order = [0, 1, 2, 3, 4, 5, 6, 3];
  const line = order.map(i => pts[i][0].toFixed(1) + "," + pts[i][1].toFixed(1)).join(" ");
  const me = pts[index];
  const others = pts.map((p, i) => i === index ? "" :
    '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.4" fill="#fff" opacity=".55"/>').join("");
  const ringText = member.enName + " · STAR 0" + (index + 1) + " · XL-001 COMET · ";
  const glyph = member.jpName.charAt(0);

  return '' +
    '<svg class="emblem-svg" viewBox="0 0 200 200" role="img" aria-label="' + T("emblemAria")(member.jpName) + '">' +
    '<defs>' +
      '<radialGradient id="' + uid + 'bg" cx="50%" cy="42%" r="62%">' +
        '<stop offset="0" stop-color="' + c + '" stop-opacity=".28"/>' +
        '<stop offset=".55" stop-color="#0B1230"/>' +
        '<stop offset="1" stop-color="#04060E"/>' +
      '</radialGradient>' +
      '<radialGradient id="' + uid + 'halo">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".95"/>' +
        '<stop offset=".3" stop-color="' + c + '" stop-opacity=".55"/>' +
        '<stop offset="1" stop-color="' + c + '" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="' + uid + 'txt" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#fff"/>' +
        '<stop offset="1" stop-color="' + c + '"/>' +
      '</linearGradient>' +
      '<filter id="' + uid + 'glow" x="-50%" y="-50%" width="200%" height="200%">' +
        '<feGaussianBlur stdDeviation="3" result="b"/>' +
        '<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      '</filter>' +
      '<path id="' + uid + 'ring" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"/>' +
    '</defs>' +
    '<rect width="200" height="200" fill="url(#' + uid + 'bg)"/>' +
    '<circle cx="100" cy="100" r="93" fill="none" stroke="' + c + '" stroke-opacity=".55" stroke-width=".8"/>' +
    '<circle cx="100" cy="100" r="76" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".6" stroke-dasharray="1.5 3"/>' +
    '<text font-family="Montserrat, sans-serif" font-size="8.5" letter-spacing="2.4" fill="' + c + '" fill-opacity=".85">' +
      '<textPath href="#' + uid + 'ring" startOffset="0" textLength="520" lengthAdjust="spacing">' + ringText + '</textPath>' +
    '</text>' +
    '<ellipse cx="100" cy="96" rx="70" ry="20" fill="none" stroke="' + c + '" stroke-opacity=".45" stroke-width=".8" transform="rotate(-16 100 96)"/>' +
    '<circle class="em-orbit-dot" cx="164" cy="76" r="2.2" fill="#fff" filter="url(#' + uid + 'glow)"/>' +
    '<polyline points="' + line + '" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".7" stroke-dasharray="1.5 2"/>' +
    others +
    '<circle cx="' + me[0].toFixed(1) + '" cy="' + me[1].toFixed(1) + '" r="11" fill="url(#' + uid + 'halo)"/>' +
    '<path d="M' + (me[0] - 7).toFixed(1) + ',' + me[1].toFixed(1) + ' h14 M' + me[0].toFixed(1) + ',' + (me[1] - 7).toFixed(1) + ' v14" stroke="#fff" stroke-width=".8"/>' +
    '<circle cx="' + me[0].toFixed(1) + '" cy="' + me[1].toFixed(1) + '" r="2.4" fill="#fff"/>' +
    '<text x="100" y="114" text-anchor="middle" font-family="Shippori Mincho, serif" font-weight="500" font-size="64" fill="url(#' + uid + 'txt)" filter="url(#' + uid + 'glow)">' + glyph + '</text>' +
    '</svg>';
}

function renderPortrait(member, index) {
  const box = document.getElementById("m-portrait-box");
  const emblemHtml = buildEmblem(member, index);
  if (!member.portraitSrc) {
    box.innerHTML = emblemHtml;
    return;
  }
  const img = document.createElement("img");
  img.src = member.portraitSrc;
  img.alt = member.jpName + "（" + member.enName + "）";
  img.onerror = () => {
    box.innerHTML = emblemHtml;
  };
  box.innerHTML = "";
  box.appendChild(img);
}

function renderTikTokEmbed(member, cleanId) {
  const captionEl = document.getElementById("embed-caption");
  const slotEl = document.getElementById("tiktok-embed-slot");
  const videoId = (member.featuredVideoId || "").trim();
  const videoUrl = (member.featuredVideoUrl || "").trim();

  if (!member.isPrivate && videoId !== "") {
    const titleText = member.videoTitle ? " - " + member.videoTitle : "";
    captionEl.textContent = T("pickupCaption")(member.jpName, titleText);
    const playerSrc =
      "https://www.tiktok.com/player/v1/" +
      encodeURIComponent(videoId) +
      "?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1";
    const watchUrl = videoUrl || (cleanId !== "" ? ("https://www.tiktok.com/@" + encodeURIComponent(cleanId) + "/video/" + encodeURIComponent(videoId)) : "https://www.tiktok.com/@sofiatori64");
    const existing = slotEl.querySelector("iframe");
    if (existing && existing.getAttribute("src") === playerSrc) {
      // 言語切替時は動画を再読込せず、リンク文言だけ更新
      const lbl = slotEl.querySelector(".embed-open-label");
      if (lbl) lbl.textContent = T("openOnTikTok");
      return;
    }
    slotEl.dataset.watchUrl = watchUrl;
    slotEl.innerHTML =
      '<div class="embed-stack">' +
      '<iframe class="tiktok-player-iframe" src="' + playerSrc + '" ' +
      'frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" ' +
      'title="' + (member.videoTitle || member.jpName + " TikTok") + '" allowfullscreen loading="lazy"></iframe>' +
      '<a href="' + watchUrl + '" target="_blank" rel="noopener noreferrer" class="embed-open-link">' +
      '<span class="embed-open-label">' + T("openOnTikTok") + '</span> ↗</a>' +
      '</div>';
  } else if (!member.isPrivate && videoUrl !== "") {
    captionEl.textContent = T("pickupCaption")(member.jpName, "");
    slotEl.innerHTML =
      '<div style="text-align:center; padding: 12px 8px;">' +
      '<p style="font-size:0.84rem; color:rgba(238,243,255,0.82); margin-bottom:12px;">' +
      T("embedPrompt")(member.jpName) + '</p>' +
      '<a href="' + videoUrl + '" target="_blank" rel="noopener noreferrer" class="comms-link-btn video-btn">' +
      '<span>' + T("playBtn")(member.jpName) + '</span><span>↗</span></a>' +
      '</div>';
  } else {
    captionEl.textContent = T("accessCaption");
    slotEl.innerHTML =
      '<div style="text-align:center; padding: 10px 6px;">' +
      '<p style="font-size:0.84rem; color:rgba(238,243,255,0.78); margin-bottom:12px;">' +
      (member.isPrivate ? T("privateMsg")(member.jpName) : T("followMain")) +
      '</p>' +
      '<a href="https://www.tiktok.com/@sofiatori64" target="_blank" rel="noopener noreferrer" class="comms-link-btn">' +
      '<span>' + T("viewMain") + '</span><span>↗</span></a>' +
      '</div>';
  }
}

/* ---------- TikTokプレーヤーのエラー時はリンク表示に切り替え ---------- */
function showEmbedFallback() {
  const slotEl = document.getElementById("tiktok-embed-slot");
  const url = slotEl.dataset.watchUrl;
  if (!url || !slotEl.querySelector("iframe")) return;
  slotEl.innerHTML =
    '<div style="text-align:center; padding: 12px 8px;">' +
    '<p style="font-size:0.84rem; color:rgba(238,243,255,0.82); margin-bottom:12px;">' + T("embedError") + '</p>' +
    '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="comms-link-btn video-btn">' +
    '<span>▶ ' + T("openOnTikTok") + '</span><span>↗</span></a>' +
    '</div>';
}

window.addEventListener("message", (e) => {
  if (!/(^|\.)tiktok\.com$/.test((() => { try { return new URL(e.origin).hostname; } catch (_) { return ""; } })())) return;
  let data = e.data;
  if (typeof data === "string") { try { data = JSON.parse(data); } catch (_) { return; } }
  if (data && data["x-tiktok-player"] && data.type === "onPlayerError") {
    showEmbedFallback();
  }
});

/* ---------- おすすめ動画 ---------- */
(function renderFeatured() {
  const slot = document.getElementById("featured-slot");
  const id = (FEATURED_VIDEO.videoId || "").trim();
  if (!id) { document.getElementById("featured").style.display = "none"; return; }
  slot.innerHTML =
    '<iframe class="tiktok-player-iframe" src="https://www.tiktok.com/player/v1/' + encodeURIComponent(id) +
    '?embed_from=webapp_share&music_info=1&description=1&autoplay=0&muted=1" ' +
    'frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" ' +
    'title="' + (FEATURED_VIDEO.title || "Featured TikTok") + '" allowfullscreen loading="lazy"></iframe>';
})();

/* ---------- タブ ---------- */
const tabsContainer = document.getElementById("tabs-nav");
membersData.forEach((m, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "tab-btn" + (idx === 0 ? " active" : "");
  btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
  btn.textContent = m.jpName + " // " + m.enName;
  btn.onclick = () => selectMember(idx);
  tabsContainer.appendChild(btn);
});

/* ---------- 7つ星マップ ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";
const starPoints = [
  { x: 40,  y: 70,  lx: 0,   ly: -16 },
  { x: 130, y: 48,  lx: 0,   ly: -16 },
  { x: 215, y: 62,  lx: 0,   ly: -16 },
  { x: 300, y: 88,  lx: 0,   ly: -16 },
  { x: 320, y: 160, lx: -14, ly: 22  },
  { x: 450, y: 174, lx: 0,   ly: 26  },
  { x: 465, y: 92,  lx: 0,   ly: -18 }
];
const mapSvg = document.getElementById("star-map-svg");
const mapCaption = document.getElementById("star-map-caption");

(function buildStarMap() {
  const line = document.createElementNS(SVG_NS, "polyline");
  line.setAttribute("class", "map-line");
  const order = [0, 1, 2, 3, 4, 5, 6, 3];
  line.setAttribute("points", order.map(i => starPoints[i].x + "," + starPoints[i].y).join(" "));
  mapSvg.appendChild(line);

  membersData.forEach((m, idx) => {
    const p = starPoints[idx];
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "star-node");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");

    const hit = document.createElementNS(SVG_NS, "circle");
    hit.setAttribute("cx", p.x); hit.setAttribute("cy", p.y); hit.setAttribute("r", 22);
    hit.setAttribute("fill", "transparent");

    const halo = document.createElementNS(SVG_NS, "circle");
    halo.setAttribute("class", "halo");
    halo.setAttribute("cx", p.x); halo.setAttribute("cy", p.y); halo.setAttribute("r", 26);

    const ray = document.createElementNS(SVG_NS, "path");
    ray.setAttribute("class", "ray");
    ray.setAttribute("d",
      "M" + (p.x - 14) + " " + p.y + " L" + (p.x + 14) + " " + p.y +
      " M" + p.x + " " + (p.y - 14) + " L" + p.x + " " + (p.y + 14));

    const core = document.createElementNS(SVG_NS, "circle");
    core.setAttribute("class", "core");
    core.setAttribute("cx", p.x); core.setAttribute("cy", p.y); core.setAttribute("r", 3);

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("class", "label");
    label.setAttribute("x", p.x + p.lx);
    label.setAttribute("y", p.y + p.ly);
    label.setAttribute("text-anchor", "middle");
    label.textContent = m.enName;

    g.append(hit, halo, ray, core, label);
    g.addEventListener("click", () => selectMember(idx));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectMember(idx); }
    });
    mapSvg.appendChild(g);
  });
})();

function updateStarMapLabels() {
  mapSvg.setAttribute("aria-label", T("mapAria"));
  document.querySelectorAll(".star-node").forEach((n, i) => {
    const m = membersData[i];
    n.setAttribute("aria-label", T("starAria")(m.jpName + "（" + m.enName + "）"));
  });
}

/* ---------- メンバー切替 ---------- */
const profilePanel = document.getElementById("profile-panel");
let isFirstRender = true;

function selectMember(index, opts) {
  const silent = opts && opts.silent;
  currentIndex = index;
  document.querySelectorAll(".tab-btn").forEach((b, i) => {
    b.classList.toggle("active", i === index);
    b.setAttribute("aria-pressed", i === index ? "true" : "false");
  });
  document.querySelectorAll(".star-node").forEach((n, i) => {
    n.classList.toggle("active", i === index);
  });

  const m = membersData[index];
  mapCaption.innerHTML = "STAR " + String(index + 1).padStart(2, "0") + " / 07 &nbsp;—&nbsp; <b>" + m.enName + "</b>";

  renderPortrait(m, index);
  document.getElementById("wm-en").textContent = m.enName;
  document.getElementById("m-role").textContent = m.role;
  document.getElementById("m-jp").textContent = m.jpName;
  document.getElementById("m-en").textContent = m.enName;
  document.getElementById("m-fanmark").textContent = m.fanmark ? "FANMARK " + m.fanmark : "";
  const supportItem = memberText(m, "supportItem");
  const supportEl = document.getElementById("m-support-item");
  supportEl.textContent = supportItem ? T("supportItemLabel") + supportItem : "";
  supportEl.style.display = supportItem ? "" : "none";
  document.getElementById("m-desc").textContent = memberText(m, "desc") || T("profilePending");

  const tiktokArea = document.getElementById("member-tiktok-area");
  const cleanId = (m.tiktokId || "").trim().replace(/^@/, "");
  const videoUrl = (m.featuredVideoUrl || "").trim();

  if (m.isPrivate) {
    tiktokArea.innerHTML = '<span class="comms-private-note">PRIVATE ACCOUNT // @' + cleanId + '</span>';
  } else if (cleanId !== "") {
    const label = (m.tiktokLabel && m.tiktokLabel.trim() !== "") ? m.tiktokLabel : "@" + cleanId;
    let html = '<a href="https://www.tiktok.com/@' + encodeURIComponent(cleanId) + '" target="_blank" rel="noopener noreferrer" class="comms-link-btn"><span>' + label + '</span><span>↗</span></a>';
    if (videoUrl !== "") {
      html += '<a href="' + videoUrl + '" target="_blank" rel="noopener noreferrer" class="comms-link-btn video-btn"><span>▶ PICKUP VIDEO</span><span>↗</span></a>';
    }
    tiktokArea.innerHTML = html;
  } else {
    tiktokArea.innerHTML = '<span class="comms-private-note">SIGNAL ENCRYPTED // NO PUBLIC ID</span>';
  }

  renderTikTokEmbed(m, cleanId);

  if (!isFirstRender && !silent) {
    profilePanel.classList.remove("is-switching");
    void profilePanel.offsetWidth;
    profilePanel.classList.add("is-switching");
  }
  isFirstRender = false;
}

/* ---------- コピー ---------- */
function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

function showCopiedState(btn, doneLabel, idleLabel) {
  btn.textContent = doneLabel || "COPIED";
  btn.classList.add("copied");
  setTimeout(() => {
    btn.textContent = idleLabel || "COPY";
    btn.classList.remove("copied");
  }, 1500);
}

function copyText(text, btn, doneLabel, idleLabel) {
  const done = () => showCopiedState(btn, doneLabel, idleLabel);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      copyTextFallback(text);
      done();
    });
  } else {
    copyTextFallback(text);
    done();
  }
}

const phraseList = document.getElementById("phrase-list");

function renderPhrases() {
  phraseList.innerHTML = "";
  phrasesData.forEach((p) => {
    const meaning = currentLang === "zh" ? "" : (currentLang === "ja" ? p.jp : (p[currentLang] || p.jp));
    const item = document.createElement("div");
    item.className = "phrase-item";
    item.innerHTML =
      '<div><div class="phrase-cn" lang="zh-CN">' + p.cn + '</div>' +
      (meaning ? '<div class="phrase-jp">' + meaning + '</div>' : '') +
      '</div><button type="button" class="copy-btn">COPY</button>';
    const btn = item.querySelector(".copy-btn");
    btn.onclick = () => copyText(p.cn, btn);
    phraseList.appendChild(item);
  });
}

const carePromptBtn = document.getElementById("care-prompt-copy");
carePromptBtn.onclick = () => {
  const text = document.getElementById("care-prompt").textContent.trim();
  copyText(text, carePromptBtn, "COPIED ✓", "COPY PROMPT");
};

/* ---------- 言語切り替え ---------- */
function detectLang() {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.includes(q)) return q;
  } catch (e) {}
  try {
    const saved = localStorage.getItem("suisei-lang");
    if (saved && LANGS.includes(saved)) return saved;
  } catch (e) {}
  const nav = (navigator.language || "ja").toLowerCase();
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("zh")) return "zh";
  if (nav.startsWith("fil") || nav.startsWith("tl")) return "fil";
  if (nav.startsWith("en")) return "en";
  return "ja";
}

function applyLang(lang) {
  currentLang = LANGS.includes(lang) ? lang : "ja";
  document.documentElement.lang = HTML_LANG[currentLang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = T(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = T(el.dataset.i18nHtml);
  });

  document.querySelectorAll(".lang-btn").forEach(b => {
    const on = b.dataset.lang === currentLang;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });

  updateStarMapLabels();
  renderPhrases();
  selectMember(currentIndex, { silent: true });

  try { localStorage.setItem("suisei-lang", currentLang); } catch (e) {}
}

document.querySelectorAll(".lang-btn").forEach(b => {
  b.addEventListener("click", () => applyLang(b.dataset.lang));
});

applyLang(detectLang());

/* ---------- スクロール表示 ---------- */
(function setupReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(t => t.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  targets.forEach(t => io.observe(t));
})();

/* ---------- 星空キャンバス（3層の奥行き・瞬き・彗星） ---------- */
(function starfield() {
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const layers = [
    { density: 1 / 5200,  rMin: 0.3, rMax: 0.8, alpha: 0.55, parallax: 0.03, drift: 0.004 },
    { density: 1 / 11000, rMin: 0.6, rMax: 1.2, alpha: 0.75, parallax: 0.08, drift: 0.008 },
    { density: 1 / 30000, rMin: 1.0, rMax: 1.8, alpha: 0.95, parallax: 0.16, drift: 0.014 }
  ];
  const palette = ["255,255,255", "205,235,255", "200,181,255", "232,211,166", "245,184,218"];

  let w = 0, h = 0, dpr = 1, stars = [], comets = [];
  let pointerX = 0, pointerY = 0, targetPX = 0, targetPY = 0;
  let nextComet = performance.now() + 1500;
  let running = true;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
    if (prefersReducedMotion) draw(performance.now());
  }

  function buildStars() {
    stars = [];
    const area = w * h;
    layers.forEach((L, li) => {
      const count = Math.min(Math.round(area * L.density), li === 0 ? 360 : 160);
      for (let i = 0; i < count; i++) {
        const tint = Math.random() < 0.72 ? palette[0] : palette[1 + Math.floor(Math.random() * 4)];
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: L.rMin + Math.random() * (L.rMax - L.rMin),
          layer: li,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.8,
          color: tint,
          glint: li === 2 && Math.random() < 0.45
        });
      }
    });
  }

  function spawnComet() {
    const fromRight = Math.random() < 0.65;
    const angle = (fromRight ? 155 : 25) * Math.PI / 180 + (Math.random() - 0.5) * 0.25;
    const speed = 7 + Math.random() * 5;
    comets.push({
      x: fromRight ? w * (0.45 + Math.random() * 0.6) : w * (-0.05 + Math.random() * 0.5),
      y: -20 + Math.random() * h * 0.35,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 140 + Math.random() * 160,
      life: 0,
      maxLife: 70 + Math.random() * 40,
      width: 1.2 + Math.random() * 1.2
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const sy = window.scrollY || 0;
    pointerX += (targetPX - pointerX) * 0.04;
    pointerY += (targetPY - pointerY) * 0.04;

    for (const s of stars) {
      const L = layers[s.layer];
      let x = s.x + pointerX * L.parallax * 60 + t * L.drift * 0.6;
      let y = s.y - sy * L.parallax + pointerY * L.parallax * 40;
      x = ((x % w) + w) % w;
      y = ((y % h) + h) % h;

      const tw = prefersReducedMotion ? 0.85 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase);
      const a = L.alpha * tw;

      ctx.beginPath();
      ctx.fillStyle = "rgba(" + s.color + "," + a.toFixed(3) + ")";
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();

      if (s.glint && tw > 0.8) {
        const g = (tw - 0.8) / 0.2;
        const len = s.r * 5 * g;
        ctx.strokeStyle = "rgba(" + s.color + "," + (0.7 * g).toFixed(3) + ")";
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(x - len, y); ctx.lineTo(x + len, y);
        ctx.moveTo(x, y - len); ctx.lineTo(x, y + len);
        ctx.stroke();
        const halo = ctx.createRadialGradient(x, y, 0, x, y, s.r * 6);
        halo.addColorStop(0, "rgba(" + s.color + "," + (0.35 * g).toFixed(3) + ")");
        halo.addColorStop(1, "rgba(" + s.color + ",0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, s.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (prefersReducedMotion) return;

    if (t > nextComet) {
      spawnComet();
      nextComet = t + 4500 + Math.random() * 6000;
    }

    for (let i = comets.length - 1; i >= 0; i--) {
      const c = comets[i];
      c.x += c.vx;
      c.y += c.vy;
      c.life++;
      const p = c.life / c.maxLife;
      const fade = p < 0.15 ? p / 0.15 : (p > 0.7 ? Math.max(0, (1 - p) / 0.3) : 1);
      const mag = Math.hypot(c.vx, c.vy);
      const tx = c.x - (c.vx / mag) * c.len;
      const ty = c.y - (c.vy / mag) * c.len;

      const grad = ctx.createLinearGradient(c.x, c.y, tx, ty);
      grad.addColorStop(0, "rgba(255,255,255," + (0.95 * fade).toFixed(3) + ")");
      grad.addColorStop(0.15, "rgba(205,235,255," + (0.55 * fade).toFixed(3) + ")");
      grad.addColorStop(0.55, "rgba(200,181,255," + (0.18 * fade).toFixed(3) + ")");
      grad.addColorStop(1, "rgba(200,181,255,0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = c.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      const head = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 10);
      head.addColorStop(0, "rgba(255,255,255," + fade.toFixed(3) + ")");
      head.addColorStop(0.3, "rgba(205,235,255," + (0.4 * fade).toFixed(3) + ")");
      head.addColorStop(1, "rgba(205,235,255,0)");
      ctx.fillStyle = head;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 10, 0, Math.PI * 2);
      ctx.fill();

      if (c.life >= c.maxLife) comets.splice(i, 1);
    }
  }

  function loop(t) {
    if (!running) return;
    draw(t);
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    targetPX = (e.clientX / Math.max(w, 1)) - 0.5;
    targetPY = (e.clientY / Math.max(h, 1)) - 0.5;
  }, { passive: true });

  if (prefersReducedMotion) {
    window.addEventListener("scroll", () => draw(performance.now()), { passive: true });
  }

  document.addEventListener("visibilitychange", () => {
    if (prefersReducedMotion) return;
    if (document.hidden) {
      running = false;
    } else if (!running) {
      running = true;
      nextComet = performance.now() + 1500;
      requestAnimationFrame(loop);
    }
  });

  resize();
  if (!prefersReducedMotion) requestAnimationFrame(loop);
})();
