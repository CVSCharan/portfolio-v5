import { createHash } from "node:crypto";
// The production compute must be reviewed again if Neon replaces the endpoint.
const productionCompute = "5d1e9a57d869e026f23886ced6488d6de9c9378532c41286e1365bd232a6d853";

export function targetsProduction(host: string) {
  const directHost = host.replace("-pooler.", ".");
  return createHash("sha256").update(directHost).digest("hex") === productionCompute;
}
