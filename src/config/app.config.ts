import  {getEnv}  from "../utils/get-env";

export interface AppConfig {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  LOG_LEVEL?: string;
  JWT_SECRET: string;
  FRONTEND_ORIGIN?: string;
  AZURE_TENANT_ID: string;
  AZURE_CLIENT_ID: string;
  AZURE_CLIENT_SECRET: string;
}

const appConfig = (): AppConfig => ({
  NODE_ENV: getEnv("NODE_ENV", "development") as AppConfig["NODE_ENV"],
  PORT: Number(getEnv("PORT")),
  LOG_LEVEL: getEnv("LOG_LEVEL", "info"),
  JWT_SECRET: getEnv("JWT_SECRET"), 
  FRONTEND_ORIGIN: getEnv("FRONTEND_ORIGIN"),
  AZURE_TENANT_ID: getEnv("AZURE_TENANT_ID"),
  AZURE_CLIENT_ID: getEnv("AZURE_CLIENT_ID"),
  AZURE_CLIENT_SECRET: getEnv("AZURE_CLIENT_SECRET"),
});

export const config = appConfig();
