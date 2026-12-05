"use strict";

// Set a YouTube watch, share, or embed URL here to show the usage video.
const INTRO_YOUTUBE_URL = "";

const spots = [
    {
        id: "kichijoji", name: "吉祥寺", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date"], image: "photo-1513635269975-59663e0ac1ad",
        description: "井の頭公園の緑と、路地裏のカフェや雑貨店。気ままに歩くだけで楽しい街。",
        nearby: ["井の頭恩賜公園", "ハモニカ横丁", "三鷹の森ジブリ美術館"]
    },
    {
        id: "yanaka", name: "谷根千", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1519608487953-e999c86e7455",
        description: "昔ながらの商店街をのんびり散策。小さなお店を見つける寄り道も楽しみ。",
        nearby: ["谷中銀座商店街", "根津神社", "上野公園"]
    },
    {
        id: "okutama", name: "奥多摩", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "active"], companions: ["solo", "friends", "family"], image: "photo-1441974231531-c6227db76b6e",
        description: "澄んだ空気と深い緑に包まれてリフレッシュ。川沿いの散歩も気持ちいい。",
        nearby: ["奥多摩湖", "日原鍾乳洞", "鳩ノ巣渓谷"]
    },
    {
        id: "asakusa", name: "浅草", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1533929736458-ca588d08c8be",
        description: "下町の雰囲気を味わいながら、浅草寺や仲見世を散策。食べ歩きも楽しみ。",
        nearby: ["浅草寺", "仲見世通り", "隅田公園"]
    },
    {
        id: "takaosan", name: "高尾山", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "active"], companions: ["solo", "friends", "family"], image: "photo-1472396961693-142e6e269027",
        description: "都心から行きやすい山で、気軽に自然を満喫。登山のあとは名物グルメも。",
        nearby: ["高尾山薬王院", "高尾山ケーブルカー", "高尾599ミュージアム"]
    },
    {
        id: "odaiba", name: "お台場", area: "東京都", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["food", "culture", "active"], companions: ["friends", "date", "family"], image: "photo-1519501025264-65ba15a82390",
        description: "海辺の景色とショッピング、エンタメをまとめて楽しめるベイエリア。",
        nearby: ["お台場海浜公園", "ダイバーシティ東京 プラザ", "デックス東京ビーチ"]
    },
    {
        id: "ueno", name: "上野", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1519608487953-e999c86e7455",
        description: "美術館や博物館をめぐったり、公園でひと休みしたり。気分に合わせて過ごせる街。",
        nearby: ["上野恩賜公園", "アメ横", "東京国立博物館"]
    },
    {
        id: "shibamata", name: "柴又", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1533929736458-ca588d08c8be",
        description: "帝釈天の参道で下町さんぽ。名物のお団子や昔ながらの景色を楽しもう。",
        nearby: ["柴又帝釈天", "帝釈天参道", "葛飾柴又寅さん記念館"]
    },
    {
        id: "jiyugaoka", name: "自由が丘", area: "東京都", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date"], image: "photo-1517248135467-4c7edcad34c4",
        description: "カフェやパティスリー、雑貨店をのぞきながら、のんびり街歩き。",
        nearby: ["九品仏浄真寺", "ラ・ヴィータ", "熊野神社"]
    },
    {
        id: "shinjuku-gyoen", name: "新宿御苑", area: "東京都", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature"], companions: ["solo", "friends", "date", "family"], image: "photo-1441974231531-c6227db76b6e",
        description: "広い庭園で季節の花や緑を眺めてひと休み。都会の真ん中でリフレッシュ。",
        nearby: ["新宿御苑", "新宿三丁目", "花園神社"]
    },
    {
        id: "yokohama", name: "横浜みなとみらい", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["food", "culture", "active"], companions: ["friends", "date", "family"], image: "photo-1519501025264-65ba15a82390",
        description: "海辺の景色もショッピングも楽しめる、何度訪れても新しい発見のあるエリア。",
        nearby: ["赤レンガ倉庫", "山下公園", "横浜中華街"]
    },
    {
        id: "kamakura", name: "鎌倉", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1493976040374-85c8e12f0c0e",
        description: "古都の静けさと海辺の開放感を一日で。お寺めぐりと食べ歩きの組み合わせも。",
        nearby: ["鶴岡八幡宮", "小町通り", "由比ヶ浜"]
    },
    {
        id: "enoshima", name: "江の島", area: "神奈川県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "food", "active"], companions: ["friends", "date", "family"], image: "photo-1500375592092-40eb2168fd21",
        description: "海風を感じながら島を散策。名物グルメや夕日の景色で心ほどける一日を。",
        nearby: ["江島神社", "新江ノ島水族館", "片瀬海岸"]
    },
    {
        id: "hakone", name: "箱根", area: "神奈川県", budget: "high", budgetText: "目安 ¥8,000〜",
        moods: ["nature", "culture"], companions: ["date", "family"], image: "photo-1470770841072-f978cf4d019e",
        description: "美術館や温泉でゆったり過ごすご褒美旅。芦ノ湖の景色も見逃せない。",
        nearby: ["彫刻の森美術館", "芦ノ湖", "箱根神社"]
    },
    {
        id: "zushi", name: "逗子・葉山", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "food"], companions: ["solo", "friends", "date", "family"], image: "photo-1500375592092-40eb2168fd21",
        description: "海辺のカフェや景色を楽しみながら、ゆったり過ごす大人の休日に。",
        nearby: ["逗子海岸", "森戸海岸", "葉山マリーナ"]
    },
    {
        id: "miura", name: "三浦半島", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "food", "active"], companions: ["friends", "date", "family"], image: "photo-1501785888041-af3ef285b470",
        description: "海沿いの景色と新鮮なまぐろを楽しむ、のんびり日帰り旅。",
        nearby: ["三崎港", "城ヶ島", "三浦海岸"]
    },
    {
        id: "yokosuka", name: "横須賀", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["food", "culture", "nature"], companions: ["friends", "date", "family"], image: "photo-1519501025264-65ba15a82390",
        description: "港町ならではの景色やグルメを楽しみながら、街を散策しよう。",
        nearby: ["三笠公園", "どぶ板通り", "猿島"]
    },
    {
        id: "odawara", name: "小田原", area: "神奈川県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1493976040374-85c8e12f0c0e",
        description: "お城の周りを散策して、かまぼこや海の幸を味わう小田原さんぽ。",
        nearby: ["小田原城", "小田原城址公園", "ミナカ小田原"]
    },
    {
        id: "kawasaki", name: "川崎", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["culture", "food", "active"], companions: ["friends", "date", "family"], image: "photo-1519501025264-65ba15a82390",
        description: "ショッピングやミュージアム、工場夜景など、いろいろな楽しみ方ができる街。",
        nearby: ["川崎大師", "ラ チッタデッラ", "東芝未来科学館"]
    },
    {
        id: "yugawara", name: "湯河原", area: "神奈川県", budget: "high", budgetText: "目安 ¥8,000〜",
        moods: ["nature"], companions: ["date", "family"], image: "photo-1470770841072-f978cf4d019e",
        description: "温泉街や渓谷をめぐって、ゆっくり過ごす癒しの小旅行。",
        nearby: ["万葉公園", "不動滝", "湯河原温泉"]
    },
    {
        id: "sagamiko", name: "相模湖", area: "神奈川県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "active"], companions: ["friends", "date", "family"], image: "photo-1472396961693-142e6e269027",
        description: "湖畔の景色やアクティビティを楽しめる、自然いっぱいのおでかけ先。",
        nearby: ["相模湖", "県立相模湖公園", "さがみ湖MORI MORI"]
    },
    {
        id: "kawagoe", name: "川越", area: "埼玉県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["friends", "date", "family"], image: "photo-1478436127897-769e1b3f0f36",
        description: "蔵造りの街並みを歩いて、さつまいもスイーツを食べ比べ。小江戸気分を満喫。",
        nearby: ["時の鐘", "菓子屋横丁", "川越氷川神社"]
    },
    {
        id: "chichibu", name: "秩父", area: "埼玉県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "active", "food"], companions: ["friends", "family"], image: "photo-1472396961693-142e6e269027",
        description: "山や渓谷の絶景に会いに行こう。自然の中で遊んだ後はご当地グルメも。",
        nearby: ["長瀞岩畳", "秩父神社", "羊山公園"]
    },
    {
        id: "tokorozawa", name: "所沢", area: "埼玉県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["culture", "food", "active"], companions: ["friends", "family"], image: "photo-1500530855697-b586d89ba3ee",
        description: "話題のカルチャー施設や緑あふれる公園へ。のんびり派もアクティブ派も。",
        nearby: ["角川武蔵野ミュージアム", "所沢航空記念公園", "西武園ゆうえんち"]
    },
    {
        id: "nagatoro", name: "長瀞", area: "埼玉県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "active", "food"], companions: ["friends", "date", "family"], image: "photo-1441974231531-c6227db76b6e",
        description: "川や岩畳の景色を眺めて、自然の中でリフレッシュ。季節の景色も魅力。",
        nearby: ["長瀞岩畳", "宝登山神社", "長瀞ラインくだり"]
    },
    {
        id: "omiya", name: "大宮", area: "埼玉県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1519608487953-e999c86e7455",
        description: "駅周辺の街歩きやカフェめぐりと、緑豊かな神社で気分転換。",
        nearby: ["武蔵一宮 氷川神社", "大宮公園", "鉄道博物館"]
    },
    {
        id: "koshigaya", name: "越谷", area: "埼玉県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["food", "active"], companions: ["friends", "date", "family"], image: "photo-1519501025264-65ba15a82390",
        description: "買い物や食事を楽しみたい日にぴったり。水辺の散歩も一緒にどうぞ。",
        nearby: ["イオンレイクタウン", "大相模調節池", "越谷香取神社"]
    },
    {
        id: "hanno", name: "飯能", area: "埼玉県", budget: "mid", budgetText: "目安 ¥3,000〜8,000",
        moods: ["nature", "active"], companions: ["friends", "family"], image: "photo-1441974231531-c6227db76b6e",
        description: "森や川の自然に包まれて、散歩やアウトドアを楽しむ休日に。",
        nearby: ["トーベ・ヤンソンあけぼの子どもの森公園", "メッツァビレッジ", "天覧山"]
    },
    {
        id: "gyoda", name: "行田", area: "埼玉県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "culture", "food"], companions: ["solo", "friends", "date", "family"], image: "photo-1478436127897-769e1b3f0f36",
        description: "古墳や城跡をめぐり、名物グルメも楽しむ歴史さんぽ。",
        nearby: ["埼玉古墳群", "忍城址", "水城公園"]
    },
    {
        id: "sayama", name: "狭山", area: "埼玉県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "food"], companions: ["solo", "friends", "date", "family"], image: "photo-1441974231531-c6227db76b6e",
        description: "お茶の産地ならではの景色や公園をめぐって、ゆったり過ごそう。",
        nearby: ["狭山稲荷山公園", "狭山茶の茶畑", "智光山公園"]
    },
    {
        id: "kawaguchi", name: "川口", area: "埼玉県", budget: "low", budgetText: "目安 ¥1,000〜3,000",
        moods: ["nature", "culture"], companions: ["solo", "friends", "date", "family"], image: "photo-1519501025264-65ba15a82390",
        description: "駅周辺の街歩きと緑豊かな公園を組み合わせて、気軽におでかけ。",
        nearby: ["川口市立グリーンセンター", "川口市立アートギャラリー・アトリア", "荒川運動公園"]
    }
];

const travelReferences = {
    kichijoji: ["吉祥寺", 803, 70, 2],
    yanaka: ["日暮里", 616, 53, 0],
    okutama: ["奥多摩", 1595, 176, 3],
    asakusa: ["浅草", 748, 58, 1],
    takaosan: ["高尾山口", 1029, 108, 3],
    odaiba: ["台場", 853, 64, 1],
    ueno: ["上野", 616, 49, 0],
    shibamata: ["柴又", 947, 91, 2],
    jiyugaoka: ["自由が丘", 288, 27, 0],
    "shinjuku-gyoen": ["新宿御苑前", 737, 71, 1],
    yokohama: ["みなとみらい", 193, 3, 0],
    kamakura: ["鎌倉", 440, 24, 0],
    enoshima: ["片瀬江ノ島", 607, 44, 1],
    hakone: ["箱根湯本", 1394, 99, 1],
    zushi: ["逗子", 440, 30, 0],
    miura: ["三崎口", 566, 72, 1],
    yokosuka: ["横須賀中央", 403, 40, 0],
    odawara: ["小田原", 1034, 57, 0],
    kawasaki: ["川崎", 253, 13, 0],
    yugawara: ["湯河原", 1408, 74, 0],
    sagamiko: ["相模湖", 1034, 98, 3],
    kawagoe: ["本川越", 1196, 120, 2],
    chichibu: ["西武秩父", 1342, 179, 3],
    tokorozawa: ["所沢", 1117, 104, 3],
    nagatoro: ["長瀞", 2632, 161, 1],
    omiya: ["大宮", 1034, 90, 0],
    koshigaya: ["越谷レイクタウン", 1221, 102, 1],
    hanno: ["飯能", 1272, 129, 3],
    gyoda: ["行田市", 2182, 145, 2],
    sayama: ["狭山市", 1236, 112, 2],
    kawaguchi: ["川口", 803, 69, 0]
};
const TRAVEL_REFERENCE_DATE = "2026年12月6日";
const YAHOO_ROUTE_SEARCH = "https://transit.yahoo.co.jp/search/result";

spots.forEach((spot) => {
    const reference = travelReferences[spot.id];
    if (reference) {
        const [station, oneWayFare, minutes, transfers] = reference;
        spot.travel = { station, oneWayFare, minutes, transfers };
    }
});

const moodNames = {
    nature: "自然に癒されたい",
    food: "おいしいもの巡り",
    culture: "街や文化を楽しむ",
    active: "アクティブに遊ぶ"
};
const budgetNames = { low: "のんびり節約", mid: "ほどよく満喫", high: "今日は贅沢に" };
const companionNames = { solo: "ひとり", friends: "友達", date: "恋人", family: "家族" };
const weatherNames = { sunny: "晴れ", cloudy: "曇り", rainy: "雨" };
const moodTagNames = { nature: "自然", food: "グルメ", culture: "街歩き", active: "アクティブ" };
const indoorSpotIds = new Set(["ueno", "koshigaya"]);
const mixedSpotIds = new Set(["kichijoji", "kamakura", "shibamata", "yokohama", "odaiba", "jiyugaoka", "hakone", "yokosuka", "odawara", "kawasaki", "tokorozawa", "omiya", "kawaguchi", "maihama", "makuhari", "ichikawa"]);
const recentResults = new Set();
const FAVORITES_STORAGE_KEY = "where-to-go-favorites-v1";
const screens = {
    home: document.querySelector("#home-screen"),
    quiz: document.querySelector("#quiz-screen"),
    results: document.querySelector("#results-screen"),
    favorites: document.querySelector("#favorites-screen"),
    plan: document.querySelector("#plan-screen")
};
const homeIntro = document.querySelector("#home-intro");
let favorites = loadFavorites();
let latestResults = [];
let lastWasRoulette = false;
let returnScreenAfterPlan = "results";

spots.forEach((spot) => {
    spot.setting = indoorSpotIds.has(spot.id)
        ? "indoor"
        : mixedSpotIds.has(spot.id)
            ? "mixed"
            : "outdoor";
});

function announceFavoriteStatus(message) {
    document.querySelector("#favorite-status").textContent = message;
}

function loadFavorites() {
    try {
        const storedValue = localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (!storedValue) return new Set();
        const savedIds = JSON.parse(storedValue);
        if (!Array.isArray(savedIds)) {
            announceFavoriteStatus("お気に入りデータを読み込めませんでした。");
            return new Set();
        }
        return new Set(savedIds.filter((id) =>
            typeof id === "string" && spots.some((spot) => spot.id === id)
        ));
    } catch {
        announceFavoriteStatus("お気に入りを保存できません。ブラウザーの保存設定をご確認ください。");
        return new Set();
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...favorites]));
        announceFavoriteStatus("");
    } catch {
        announceFavoriteStatus("お気に入りを保存できません。ブラウザーの保存設定をご確認ください。");
    }
}

function updateFavoriteCount() {
    document.querySelector("#favorite-count").textContent = String(favorites.size);
}

function getYouTubeEmbedUrl(value) {
    if (!value.trim()) return null;

    let url;
    try {
        url = new URL(value);
    } catch {
        return null;
    }

    const host = url.hostname.replace(/^www\./, "");
    let videoId = "";
    if (host === "youtu.be") {
        videoId = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
        if (url.pathname === "/watch") {
            videoId = url.searchParams.get("v") || "";
        } else {
            const pathParts = url.pathname.split("/").filter(Boolean);
            if (["embed", "shorts", "live"].includes(pathParts[0])) {
                videoId = pathParts[1] || "";
            }
        }
    }

    return /^[\w-]{11}$/.test(videoId)
        ? `https://www.youtube-nocookie.com/embed/${videoId}`
        : null;
}

function setupIntroVideo() {
    const embedUrl = getYouTubeEmbedUrl(INTRO_YOUTUBE_URL);
    if (!embedUrl) {
        if (INTRO_YOUTUBE_URL.trim()) {
            document.querySelector("#movie-placeholder").innerHTML =
                "<strong>動画URLを読み込めませんでした</strong><p>where-to-go.js の INTRO_YOUTUBE_URL にYouTubeの共有リンクを設定してください。</p>";
        }
        return;
    }

    const iframe = document.createElement("iframe");
    iframe.src = embedUrl;
    iframe.title = "WHERE TO GO? アプリの使用動画";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    document.querySelector("#movie-frame").replaceChildren(iframe);
}

function setupHeroImageFallbacks() {
    document.querySelectorAll(".hero-photo img").forEach((image) => {
        const showFallback = () => {
            image.hidden = true;
            image.parentElement.querySelector(".hero-photo-fallback").hidden = false;
        };
        image.addEventListener("error", showFallback, { once: true });
        if (image.complete && image.naturalWidth === 0) showFallback();
    });
}

function showScreen(name) {
    Object.entries(screens).forEach(([screenName, element]) => {
        const isCurrent = screenName === name;
        element.hidden = !isCurrent;
        element.classList.toggle("is-active", isCurrent);
    });
    homeIntro.hidden = name !== "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function getConditions() {
    const formData = new FormData(document.querySelector("#search-form"));
    return {
        mood: formData.get("mood"),
        budget: formData.get("budget"),
        area: formData.get("area"),
        companion: formData.get("companion"),
        weather: formData.get("weather")
    };
}

function conditionSummary(conditions, isSurprise) {
    if (isSurprise || (!conditions.mood && !conditions.budget && !conditions.area && !conditions.companion && !conditions.weather)) {
        return "東京・神奈川・埼玉から気ままにピックアップしました。";
    }
    const selected = [
        conditions.mood && moodNames[conditions.mood],
        conditions.budget && budgetNames[conditions.budget],
        conditions.area,
        conditions.weather && `${weatherNames[conditions.weather]}の日向け`
    ].filter(Boolean);
    const companion = conditions.companion === "solo"
        ? "ひとりで"
        : conditions.companion
            ? `${companionNames[conditions.companion]}と`
            : "";
    if (companion && selected.length > 0) {
        return `${selected.join(" ・ ")}で、${companion}行くおでかけ候補です。`;
    }
    if (companion) return `${companion}行くおでかけ候補です。`;
    return `${selected.join(" ・ ")} のおでかけ候補です。`;
}

function renderCard(spot, index) {
    const imageUrl = `https://images.unsplash.com/${spot.image}?auto=format&fit=crop&w=900&q=82`;
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.name + " " + spot.area)}`;
    const nearby = spot.nearby.map((place) => `<li>${escapeHtml(place)}</li>`).join("");
    const moodTags = spot.moods.map((mood) =>
        `<li class="mood-tag">${escapeHtml(moodTagNames[mood])}</li>`
    ).join("");
    const settingName = { indoor: "屋内", outdoor: "屋外", mixed: "屋内・屋外" }[spot.setting];
    const isFavorite = favorites.has(spot.id);
    const travelInfo = renderTravelInfo(spot);
    return `
        <article class="result-card" data-spot-id="${escapeHtml(spot.id)}">
            <div class="result-image">
                <img src="${imageUrl}" alt="${escapeHtml(spot.name)}のおでかけイメージ" loading="lazy">
                <span class="result-number">${String(index + 1).padStart(2, "0")}</span>
                <button class="favorite-toggle${isFavorite ? " is-favorite" : ""}" type="button" data-action="favorite" data-spot-id="${escapeHtml(spot.id)}" aria-label="${isFavorite ? "お気に入りから削除" : "お気に入りに追加"}: ${escapeHtml(spot.name)}" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
            </div>
            <div class="result-body">
                <span class="result-area">${escapeHtml(spot.area)}</span>
                <h2 class="result-title">${escapeHtml(spot.name)}</h2>
                <p class="result-description">${escapeHtml(spot.description)}</p>
                <p class="result-budget">${escapeHtml(spot.budgetText)}</p>
                ${travelInfo}
                <div class="spot-tags" aria-label="スポットの特徴">
                    <span class="spot-setting">${settingName}</span>
                    <ul>${moodTags}</ul>
                </div>
                <h3 class="nearby-title">近くのおすすめ</h3>
                <ul class="nearby-list">${nearby}</ul>
                <div class="card-actions">
                    <a class="map-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">
                        Google マップ <span aria-hidden="true">↗</span>
                    </a>
                    <button class="plan-button" type="button" data-action="plan" data-spot-id="${escapeHtml(spot.id)}">1日プランを作る</button>
                </div>
            </div>
        </article>`;
}

function formatTravelDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return hours ? `${hours}時間${remainingMinutes ? `${remainingMinutes}分` : ""}` : `${remainingMinutes}分`;
}

function renderTravelInfo(spot) {
    if (!spot.travel) {
        return `<p class="travel-unavailable">横浜駅からの参考運賃は未登録です。</p>`;
    }
    const { station, oneWayFare, minutes, transfers } = spot.travel;
    const routeUrl = new URL(YAHOO_ROUTE_SEARCH);
    routeUrl.searchParams.set("from", "横浜駅");
    routeUrl.searchParams.set("to", `${station}駅`);
    const roundTripFare = oneWayFare * 2;
    const transferText = transfers === 0 ? "乗換なし" : `乗換${transfers}回`;
    return `
        <section class="travel-info" aria-label="横浜駅からの電車運賃">
            <h3>横浜駅からの電車運賃</h3>
            <p class="travel-station">目的地の最寄り駅：${escapeHtml(station)}駅</p>
            <dl class="travel-fares">
                <div><dt>片道</dt><dd>¥${oneWayFare.toLocaleString("ja-JP")}</dd></div>
                <div><dt>往復</dt><dd>¥${roundTripFare.toLocaleString("ja-JP")}</dd></div>
                <div><dt>所要時間</dt><dd>約${formatTravelDuration(minutes)}</dd></div>
                <div><dt>乗り換え</dt><dd>${transferText}</dd></div>
            </dl>
            <p class="travel-note">登録した参考運賃（Yahoo!路線情報の経路候補1・ICカード運賃／${TRAVEL_REFERENCE_DATE}確認）。改定や時刻により変わり、駅から施設までの交通費や追加料金は含まれない場合があります。</p>
            <a class="travel-source" href="${routeUrl.href}" target="_blank" rel="noopener noreferrer">Yahoo!路線情報で最新の経路・運賃を確認 ↗</a>
        </section>`;
}

function findSpots(conditions, { avoidRecent = false } = {}) {
    const matchesConditions = (spot, { includeMood = true, includeBudget = true, includeArea = true, includeCompanion = true } = {}) =>
        (!includeMood || !conditions.mood || spot.moods.includes(conditions.mood)) &&
        (!includeBudget || !conditions.budget || spot.budget === conditions.budget) &&
        (!includeArea || !conditions.area || spot.area === conditions.area) &&
        (!includeCompanion || !conditions.companion || spot.companions.includes(conditions.companion));
    const searchLevels = [
        {
            filter: (spot) => matchesConditions(spot),
            message: ""
        },
        {
            filter: (spot) => matchesConditions(spot, { includeBudget: false }),
            message: "予算条件を少し広げて、条件に近いおすすめスポットを選びました！"
        },
        {
            filter: (spot) => matchesConditions(spot, { includeMood: false, includeBudget: false }),
            message: "気分と予算の条件を少し広げて、条件に近いおすすめスポットを選びました！"
        },
        {
            filter: (spot) => !conditions.area || spot.area === conditions.area,
            message: "選んだエリアからおすすめスポットを選びました！"
        },
        {
            filter: () => true,
            message: "条件を広げて、登録済みのスポットからおすすめを選びました！"
        }
    ];
    let selectedLevel;
    let matches;
    for (const level of searchLevels) {
        const levelMatches = spots.filter(level.filter);
        if (levelMatches.length === 0) continue;
        const freshMatches = avoidRecent
            ? levelMatches.filter((spot) => !recentResults.has(spot.id))
            : levelMatches;
        if (freshMatches.length > 0) {
            selectedLevel = level;
            matches = shuffled(freshMatches);
            break;
        }
        if (!selectedLevel) {
            selectedLevel = level;
            matches = shuffled(levelMatches);
        }
    }

    if (!matches?.length) {
        recentResults.clear();
        matches = shuffled(spots);
        selectedLevel = searchLevels[searchLevels.length - 1];
    } else if (avoidRecent && matches.every((spot) => recentResults.has(spot.id))) {
        recentResults.clear();
    }

    if (conditions.weather) {
        const preferredSettings = {
            sunny: ["outdoor", "mixed", "indoor"],
            cloudy: ["mixed", "outdoor", "indoor"],
            rainy: ["indoor", "mixed", "outdoor"]
        }[conditions.weather];
        if (preferredSettings) {
            matches.sort((first, second) =>
                preferredSettings.indexOf(first.setting) - preferredSettings.indexOf(second.setting)
            );
        }
    }

    return { spots: matches.length > 0 ? matches : shuffled(spots), message: selectedLevel.message };
}

function renderResults(results) {
    const resultsList = document.querySelector("#results-list");
    const noResults = document.querySelector("#no-results");
    resultsList.innerHTML = results.map(renderCard).join("");
    resultsList.hidden = results.length === 0;
    noResults.hidden = results.length !== 0;
}

function renderFavorites() {
    const savedSpots = spots.filter((spot) => favorites.has(spot.id));
    const favoritesList = document.querySelector("#favorites-list");
    favoritesList.innerHTML = savedSpots.map(renderCard).join("");
    favoritesList.hidden = savedSpots.length === 0;
    document.querySelector("#no-favorites").hidden = savedSpots.length !== 0;
    updateFavoriteCount();
}

function showResults(conditions, isSurprise = false, options = {}) {
    const search = findSpots(conditions, { avoidRecent: options.avoidRecent });
    const matches = search.spots;
    const results = options.roulette && matches.length > 0
        ? [matches[Math.floor(Math.random() * matches.length)]]
        : matches.slice(0, 5);
    latestResults = results;
    lastWasRoulette = Boolean(options.roulette);
    renderResults(results);
    document.querySelector("#results-summary").textContent = options.roulette
        ? `ルーレットで決定！ ${results[0].name} へ出かけよう。`
        : search.message || conditionSummary(conditions, isSurprise);
    document.querySelector("#again-button").innerHTML = options.roulette
        ? '<span aria-hidden="true">⟳</span> もう一度ルーレット'
        : '<span aria-hidden="true">⟳</span> 別の場所を探す';
    results.forEach((spot) => recentResults.add(spot.id));
    showScreen("results");
}

function toggleFavorite(spotId) {
    if (favorites.has(spotId)) favorites.delete(spotId);
    else favorites.add(spotId);
    saveFavorites();
    updateFavoriteCount();
    renderResults(latestResults);
    renderFavorites();
}

function handleCardAction(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const spot = spots.find((item) => item.id === button.dataset.spotId);
    if (!spot) return;

    if (button.dataset.action === "favorite") {
        toggleFavorite(spot.id);
    } else if (button.dataset.action === "plan") {
        showPlan(spot);
    }
}

function showPlan(spot) {
    returnScreenAfterPlan = Object.entries(screens).find(([, element]) => !element.hidden)?.[0] || "results";
    document.querySelector("#plan-summary").textContent =
        `${spot.area} ・ ${spot.name} ・ ${spot.budgetText}を目安にした、おすすめの回り方です。${spot.travel ? ` 横浜駅から${spot.travel.station}駅まで片道¥${spot.travel.oneWayFare.toLocaleString("ja-JP")}、往復¥${(spot.travel.oneWayFare * 2).toLocaleString("ja-JP")}（登録参考運賃）。` : ""}`;
    const stops = [
        { time: "10:00", title: `${spot.name}に到着`, place: spot.name, description: "まずはメインエリアを散策して、街の雰囲気を楽しみましょう。" },
        { time: "12:00", title: "近くのスポットへ", place: spot.nearby[0], description: "周辺のおすすめを訪れて、途中でランチや休憩を。" },
        { time: "14:30", title: "もうひとつ寄り道", place: spot.nearby[1], description: "気になる場所をゆっくり見て回る午後の時間。" },
        { time: "16:00", title: "最後の立ち寄り先", place: spot.nearby[2], description: "旅の締めくくりに、もう一か所楽しみましょう。" }
    ];
    document.querySelector("#itinerary").innerHTML = stops.map((stop, index) => {
        const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.place + " " + spot.area)}`;
        return `
            <article class="itinerary-stop">
                <div class="itinerary-time">${stop.time}</div>
                <div class="itinerary-marker" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>
                <div class="itinerary-copy">
                    <h2>${escapeHtml(stop.title)}</h2>
                    <p class="itinerary-place">${escapeHtml(stop.place)}</p>
                    <p>${escapeHtml(stop.description)}</p>
                    <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">Googleマップで見る ↗</a>
                </div>
            </article>`;
    }).join("");
    document.querySelector("#plan-map-link").href =
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.name + " " + spot.area)}`;
    showScreen("plan");
}

function openFavorites() {
    const currentScreen = Object.entries(screens).find(([, element]) => !element.hidden)?.[0];
    if (currentScreen && currentScreen !== "favorites") returnScreenAfterFavorites = currentScreen;
    renderFavorites();
    showScreen("favorites");
}

let returnScreenAfterFavorites = "home";

document.querySelector("#start-button").addEventListener("click", () => showScreen("quiz"));
document.querySelector("#back-home-button").addEventListener("click", () => showScreen("home"));
document.querySelector("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    showResults(getConditions());
});
document.querySelector("#surprise-button").addEventListener("click", () => {
    document.querySelector("#search-form").reset();
    showResults({ mood: null, budget: null, area: null, companion: null, weather: null }, true);
});
document.querySelector("#roulette-button").addEventListener("click", () => {
    showResults(getConditions(), false, { roulette: true });
});
document.querySelector("#edit-button").addEventListener("click", () => showScreen("quiz"));
document.querySelector("#no-results-edit-button").addEventListener("click", () => showScreen("quiz"));
document.querySelector("#again-button").addEventListener("click", () => {
    showResults(getConditions(), false, { avoidRecent: true, roulette: lastWasRoulette });
});
document.querySelector("#results-list").addEventListener("click", handleCardAction);
document.querySelector("#favorites-list").addEventListener("click", handleCardAction);
document.querySelector("#open-favorites-button").addEventListener("click", openFavorites);
document.querySelector("#favorites-back-button").addEventListener("click", () => showScreen(returnScreenAfterFavorites));
document.querySelector("#favorites-home-button").addEventListener("click", () => showScreen("home"));
document.querySelector("#plan-back-button").addEventListener("click", () => showScreen(returnScreenAfterPlan));

setupHeroImageFallbacks();
setupIntroVideo();
updateFavoriteCount();
