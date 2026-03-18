import { v4 as uuidv4 } from "uuid";
import { IdeSettings } from "../..";
import { isHubEnv } from "../AuthTypes";
import { getControlPlaneEnv } from "../env";

export async function getAuthUrlForTokenPage(
  ideSettingsPromise: Promise<IdeSettings>,
  useOnboarding: boolean,
): Promise<string> {
  const env = await getControlPlaneEnv(ideSettingsPromise);

  if (!isHubEnv(env)) {
    throw new Error("Sign in disabled");
  }

  const state = uuidv4();
  const callbackPath = `${useOnboarding ? "onboarding-" : ""}callback`;
  return new URL(`tokens/${callbackPath}?state=${state}`, env.APP_URL).toString();
}
