import { isFromAnotherSite } from "@/src/lib/form-request";
import { closeSession } from "@/src/lib/private-access";

export async function POST(request: Request) {
  if (isFromAnotherSite(request)) {
    return new Response(null, { status: 403 });
  }
  await closeSession();
  return new Response(null, { status: 303, headers: { location: "/suivi" } });
}
