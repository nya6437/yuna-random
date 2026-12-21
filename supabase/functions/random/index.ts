// 남윤아 랜덤 페이지용 Edge Function: 호출할 때마다 오늘의 한마디·행운 색·숫자를 무작위로 돌려줍니다.
const NAME = "남윤아";

const messages = [
  "오늘은 생각한 것보다 일이 술술 풀리는 날이에요.",
  "작은 시도 하나가 큰 변화를 만들어요.",
  "커피 한 잔의 여유가 좋은 아이디어를 데려와요.",
  "오늘 만나는 사람에게서 반가운 소식을 들어요.",
  "미뤄 둔 일을 하나 끝내면 마음이 가벼워져요.",
  "새로 배운 것이 곧 쓸모 있게 돼요.",
  "웃는 얼굴이 오늘의 행운을 불러요.",
  "천천히 가도 괜찮아요. 방향이 맞으니까요.",
  "오늘 저장한 코드가 내일의 나를 구해요.",
  "배포 버튼을 누를 용기가 생기는 날이에요.",
];

const colors = [
  { name: "코랄", hex: "#FF7F6B" },
  { name: "민트", hex: "#3CC6A8" },
  { name: "라벤더", hex: "#9B87F5" },
  { name: "선샤인", hex: "#F5B82E" },
  { name: "스카이", hex: "#4AA8F0" },
  { name: "체리", hex: "#E8547A" },
];

const emojis = ["🍀", "🌈", "✨", "🌻", "🚀", "🎈", "🍊", "🦋"];

const pick = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve((req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });

  const body = {
    name: NAME,
    message: pick(messages),
    color: pick(colors),
    emoji: pick(emojis),
    luckyNumber: Math.floor(Math.random() * 99) + 1,
    servedBy: "supabase-edge-function",
    at: new Date().toISOString(),
  };

  return new Response(JSON.stringify(body), {
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8" },
  });
});
