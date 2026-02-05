export type BillingFrequency = "monthly" | "yearly" | "weekly";
export type SubscriptionStatus = "active" | "cancelled" | "paused";

export type Subscription = {
  id: string;
  serviceName: string;
  amount: number;
  currency: string;
  frequency: BillingFrequency;
  monthlyAmount: number;
  category: string;
  nextBillingDate: string;
  cancelUrl: string;
  status: SubscriptionStatus;
  emailSender: string;
  logoUrl: string;
  detectedAt: string;
  createdAt: string;
};

export type Recommendation = {
  id: string;
  title: string;
  detail: string;
  impact: string;
  potentialMonthlySavings?: number;
  tag?: "overlap" | "unused" | "downgrade" | "annual";
};
