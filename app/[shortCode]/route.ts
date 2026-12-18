import { redirect } from "next/navigation";

export async function GET(
  _request: Request,
  context: RouteContext<"/[shortCode]">,
) {
  const { shortCode } = await context.params;
  const { getTargetUrlByShortCode } = await import("@/data/links");
  const targetUrl = await getTargetUrlByShortCode(shortCode);

  if (!targetUrl) {
    return new Response(null, { status: 404 });
  }

  const destination = new URL(targetUrl);

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    throw new Error("Stored link target must use HTTP or HTTPS");
  }

  redirect(destination.href);
}
