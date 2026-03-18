import { ModelProviderTags } from "../../../components/modelSelection/utils";
import { ModelPackage } from "./models";

interface OpenRouterModel {
  id: string;
  name: string;
  description: string;
  context_length: number;
  hugging_face_id: string;
}

function convertOpenRouterModelToPackage(model: OpenRouterModel): ModelPackage {
  return {
    title: model.name,
    description: model.description,
    params: {
      title: model.name,
      model: model.id,
      contextLength: model.context_length,
    },
    isOpenSource: !!model.hugging_face_id,
    tags: [ModelProviderTags.RequiresApiKey],
    providerOptions: ["openai"],
    icon: "openai.png",
  };
}

async function fetchOpenRouterModelsFromAPI(): Promise<OpenRouterModel[]> {
  return [];
}

export async function getOpenRouterModelsList(): Promise<ModelPackage[]> {
  const models: { [key: string]: ModelPackage } = {};

  const apiModels = await fetchOpenRouterModelsFromAPI();

  apiModels.forEach((model: OpenRouterModel) => {
    if (!model.id || !model.name) {
      console.warn("Skipping model with missing id or name", model);
      return;
    }

    // Create a unique key from the model id (replace slashes and dots with underscores)
    const key = model.id.replace(/[\/.]/g, "_");

    try {
      models[key] = convertOpenRouterModelToPackage(model);
    } catch (error) {
      console.error(`Failed to convert model ${model.id}:`, error);
    }
  });

  return Object.values(models);
}
