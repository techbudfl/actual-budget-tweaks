/** How real transactions' running balances treat the scheduled ones before them; synced as it changes. */
export const BALANCE_KEY = "scheduled-balance";

export type BalanceMode = "bank" | "forecast";

export const isForecast = (value: unknown) => value === "forecast";
