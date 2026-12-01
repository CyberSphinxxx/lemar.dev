import CV from "../../cv.json";
export const prerender = true;
export function GET() {
  return new Response(JSON.stringify(CV, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
