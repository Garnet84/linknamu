import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";

// 링크별 클릭 수를 조회합니다. 예: { "github": 12, "blog": 3 }
export async function GET() {
  // 빌드 때 미리 렌더링하지 않고 요청마다 최신 값을 읽습니다.
  await connection();

  try {
    return Response.json(await getClickCounts());
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
