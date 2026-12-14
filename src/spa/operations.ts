import { useEffect, useRef, useState } from "react";
import { http } from "./api";

type Op<Args, Res> = ((args?: Args) => Promise<Res>) & { __path: string };

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
// Wasp wire format is superjson: {json, meta}. We send/accept the json part.
const op = <Args = any, Res = any>(name: string): Op<Args, Res> => {
  const fn = (async (args?: Args) => {
    const out = await http(`/operations/${kebab(name)}`, {
      method: "POST",
      body: { json: args ?? null },
    });
    return (out && "json" in out ? out.json : out) as Res;
  }) as Op<Args, Res>;
  fn.__path = name;
  return fn;
};

export const getDailyStats = op("getDailyStats");
export const getPaginatedUsers = op("getPaginatedUsers");
export const updateIsUserAdminById = op("updateIsUserAdminById");
export const getCustomerPortalUrl = op("getCustomerPortalUrl");
export const generateCheckoutSession = op("generateCheckoutSession");
export const getGptResponses = op("getGptResponses");
export const generateGptResponse = op("generateGptResponse");
export const getAllTasksByUser = op("getAllTasksByUser");
export const createTask = op("createTask");
export const updateTask = op("updateTask");
export const deleteTask = op("deleteTask");
export const getAllFilesByUser = op("getAllFilesByUser");
export const getDownloadFileSignedURL = op("getDownloadFileSignedURL");
export const addFileToDb = op("addFileToDb");
export const createFileUploadUrl = op("createFileUploadUrl");
export const deleteFile = op("deleteFile");

export function useQuery<Args, Res>(
  query: (args?: Args) => Promise<Res>,
  args?: Args,
  options: { enabled?: boolean; [k: string]: unknown } = {},
) {
  const [state, setState] = useState<{
    data?: Res;
    error?: Error | null;
    isLoading: boolean;
  }>({ isLoading: options.enabled !== false });
  const key = JSON.stringify(args ?? null);
  const run = useRef(0);
  useEffect(() => {
    if (options.enabled === false) return;
    const id = ++run.current;
    setState((s) => ({ ...s, isLoading: true }));
    query(args).then(
      (data) => id === run.current && setState({ data, error: null, isLoading: false }),
      (error) => id === run.current && setState({ error, isLoading: false }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, key, options.enabled]);
  return { ...state, isFetching: state.isLoading };
}
