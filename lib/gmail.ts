import { mockSubscriptions } from "./mock-subscriptions";
import type { Subscription } from "./types";

export type GmailScanResult = {
  emailsScanned: number;
  subscriptionsFound: number;
  subscriptions: Subscription[];
};

export const scanGmailMock = async (): Promise<GmailScanResult> => {
  return {
    emailsScanned: 412,
    subscriptionsFound: mockSubscriptions.length,
    subscriptions: mockSubscriptions,
  };
};

// Placeholder for the real Gmail integration.
// We'll swap this with googleapis + OAuth when Gmail is wired up.
export const scanGmail = async (): Promise<GmailScanResult> => scanGmailMock();
