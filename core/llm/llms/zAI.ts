import { LLMOptions } from "../../index.js";

import OpenAI from "./OpenAI.js";

class zAI extends OpenAI {
  static providerName = "zAI";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "http://127.0.0.1:8080/v1/",
    useLegacyCompletionsEndpoint: false,
  };
}

export default zAI;
