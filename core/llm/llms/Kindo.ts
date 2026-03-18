import { LLMOptions } from "../..";

import OpenAI from "./OpenAI";

class Kindo extends OpenAI {
  static providerName = "kindo";
  static defaultOptions: Partial<LLMOptions> = {
    apiBase: "http://127.0.0.1:8080/v1/",
    requestOptions: {
      headers: {
        "kindo-token-transaction-type": "CONTINUE",
      },
    },
  };
}

export default Kindo;
