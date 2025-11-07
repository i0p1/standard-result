export type Status = "error" | "success";

export type Level = "error" | "success" | "warn" | "info";

export type BaseOptions = {
  level?: Level;
  status: Status;
  data?: unknown;
  timestamp?: Date;
  message?: string;
};

export type Result<O extends BaseOptions> = {
  status: O["status"];
  level: O extends { level: infer L }
    ? L
    : O["status"] extends "error"
    ? "error"
    : "success";
  timestamp: string;
} & (O extends { data: infer D } ? { data: D } : { data: null }) &
  (O extends { message: infer M } ? { message: M } : { message: null });

export function createResult<O extends BaseOptions>(options: O): Result<O> {
  const base = {
    status: options.status,
    timestamp: (options.timestamp ?? new Date()).toISOString(),
    level: options.level ?? (options.status === "error" ? "error" : "success"),
  } as const;

  const dataPart = (
    "data" in options ? { data: options.data } : { data: null }
  ) as O extends { data: infer D } ? { data: D } : { data: null };

  const messagePart = (
    "message" in options ? { message: options.message } : { message: null }
  ) as O extends { message: infer M } ? { message: M } : { message: null };

  return { ...base, ...dataPart, ...messagePart } as Result<O>;
}
