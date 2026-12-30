import { getVisitorIp, isFromAnotherSite, isTooFrequent } from "@/src/lib/form-request";
import { isAccessConfigured, isPasswordValid, openSession } from "@/src/lib/private-access";

const goTo = (location: string) => new Response(null, { status: 303, headers: { location } });

export async function POST(request: Request) {
  if (isFromAnotherSite(request)) {
    return new Response(null, { status: 403 });
  }
  if (!isAccessConfigured()) {
    return goTo("/suivi?erreur=configuration");
  }
  if (isTooFrequent(`suivi:ip:${getVisitorIp(request)}`, 8) || isTooFrequent("suivi:tous", 60)) {
    return goTo("/suivi?erreur=attente");
  }

  const form = await request.formData().catch(() => null);
  if (!isPasswordValid(form?.get("password"))) {
    return goTo("/suivi?erreur=motdepasse");
  }

  await openSession();
  return goTo("/suivi");
}
