import { IReferrerAnalytics } from "./ReferrerAnalytics";
import { IDateAnalytics } from "./DateAnalytics";

export interface IUrlAnalyticsResponse {
    longUrl: string;
    shortUrl: string;
    totalClicksForUrl: number;
    referrersInfo : IReferrerAnalytics[];
    clicksOverTime : IDateAnalytics[];
}