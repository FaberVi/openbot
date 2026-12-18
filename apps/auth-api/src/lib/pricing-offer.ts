import { createServerFn } from "@tanstack/solid-start";
import { getRequest } from "@tanstack/solid-start/server";
import { requestCountry } from "../server/request-country";
import { isEuCountry, LIST_PRICE_PLANS, type PricingOffer } from "./pricing-page";

export const readPricingOffer = createServerFn({ method: "GET" }).handler(async (): Promise<PricingOffer> => {
  const [{ getRequest }, { requestCountry }, { requestBillingService }, { runApiEffect }, { BillingError }] =
    await Promise.all([
      import("@tanstack/solid-start/server"),
      import("../server/request-country"),
      import("../server/request-auth"),
      import("../server/effect-runtime"),
      import("../server/billing-errors"),
    ]);
  const inEu = isEuCountry(requestCountry(getRequest()));
  try {
    const billing = requestBillingService();
    if (!billing) return { plans: LIST_PRICE_PLANS, inEu };
    const catalog = await runApiEffect(billing.catalog());
    const licenseTrialEnd = billing.license.trialEnd();
    return { plans: catalog.plans, inEu, ...(licenseTrialEnd === null ? {} : { licenseTrialEnd }) };
    const { siteData } = await import("../server/site-data");
    return await siteData.pricing(inEu);
  } catch {
    console.warn("pricing: the account service did not return prices");
    return { plans: LIST_PRICE_PLANS, inEu };
  }
});
