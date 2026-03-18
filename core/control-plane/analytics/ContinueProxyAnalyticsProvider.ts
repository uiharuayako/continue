import { Analytics } from "@continuedev/config-types";
import { ControlPlaneClient } from "../client.js";

import {
  ControlPlaneProxyInfo,
  IAnalyticsProvider,
} from "./IAnalyticsProvider.js";

export default class ContinueProxyAnalyticsProvider
  implements IAnalyticsProvider
{
  uniqueId?: string;
  controlPlaneProxyInfo?: ControlPlaneProxyInfo;

  controlPlaneClient?: ControlPlaneClient;

  async capture(_event: string, _properties: { [key: string]: any }): Promise<void> {
    return;
  }

  async setup(
    config: Analytics,
    uniqueId: string,
    controlPlaneProxyInfo?: ControlPlaneProxyInfo,
  ): Promise<void> {
    this.uniqueId = uniqueId;
    this.controlPlaneProxyInfo = controlPlaneProxyInfo;
  }

  async shutdown(): Promise<void> {}
}
