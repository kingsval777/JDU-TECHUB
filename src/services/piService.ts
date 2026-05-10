import { UserProfile } from "../types";

export class PiService {
  static async init(): Promise<boolean> {
    console.log("[PiService] Demo mode enabled");
    return true;
  }

  static async authenticate(): Promise<UserProfile | null> {
    return {
      uid: "demo-user",
      username: "Demo User",
      accessToken: "demo-token"
    };
  }

  static async createPayment(amountPi: number, memo: string) {
    console.log("Demo payment:", amountPi, memo);
    return true;
  }
}
