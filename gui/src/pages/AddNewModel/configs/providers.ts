import { HTMLInputTypeAttribute } from "react";
import { ModelProviderTags } from "../../../components/modelSelection/utils";
import { completionParamsInputs } from "./completionParamsInputs";
import type { ModelPackage } from "./models";
import { models } from "./models";

export interface InputDescriptor {
  inputType: HTMLInputTypeAttribute;
  key: string;
  label: string;
  placeholder?: string;
  defaultValue?: string | number;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  required?: boolean;
  description?: string;
  [key: string]: any;
}

export interface ProviderInfo {
  title: string;
  icon?: string;
  provider: string;
  description: string;
  longDescription?: string;
  tags?: ModelProviderTags[];
  packages: ModelPackage[];
  params?: any;
  collectInputFor?: InputDescriptor[];
  refPage?: string;
  apiKeyUrl?: string;
  downloadUrl?: string;
}

const completionParamsInputsConfigs = Object.values(completionParamsInputs);

export async function initializeOpenRouterModels() {
  return;
}

export const apiBaseInput: InputDescriptor = {
  inputType: "text",
  key: "apiBase",
  label: "Internal OpenAI-Compatible Endpoint",
  placeholder: "e.g. http://10.0.0.15:8080/v1",
  required: true,
};

export const providers: Partial<Record<string, ProviderInfo>> = {
  openai: {
    title: "OpenAI-Compatible",
    provider: "openai",
    description:
      "Use an internally deployed OpenAI-compatible gateway or model service.",
    longDescription:
      "This internal-only build supports only internally hosted OpenAI-compatible endpoints. Set your company API base URL, model name, and token here.",
    icon: "openai.png",
    tags: [ModelProviderTags.RequiresApiKey],
    packages: [models.AUTODETECT],
    collectInputFor: [
      {
        inputType: "text",
        key: "apiKey",
        label: "API Key",
        placeholder: "Enter your internal API token",
        required: true,
      },
      apiBaseInput,
      {
        inputType: "text",
        key: "model",
        label: "Model Name",
        placeholder: "e.g. gpt-4o-mini or qwen2.5-coder-7b-instruct",
        required: true,
      },
      ...completionParamsInputsConfigs,
    ],
  },
};
