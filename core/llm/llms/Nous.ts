import { LLMOptions } from "../..";

import OpenAI from "./OpenAI";

class Nous extends OpenAI {
  static providerName = "nous";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "http://127.0.0.1:8080/v1",
    useLegacyCompletionsEndpoint: false,
  };
}

export default Nous;
