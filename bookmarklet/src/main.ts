const playerDataUrl = "https://new.chunithm-net.com/chuni-mobile/html/mobile/home/playerData/";
const bestUrl = playerDataUrl + "ratingDetailBest/";
const newUrl = playerDataUrl + "ratingDetailRecent/";
const nextUrl = playerDataUrl + "ratingDetailNext/";

async function getDOMFromUrl(url: string): Promise<Document | null> {
    const res = await fetch(url);
    if (res.ok) {
        const txt = await res.text();
        return new DOMParser().parseFromString(txt, "text/html");
    }
    return null;
}

(function () {})();
