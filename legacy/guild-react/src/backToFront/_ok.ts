// src/api/_ok.ts
export type Ok = { ok: true } | { ok: false; error: string };
export type OkData<T> = { ok: true; data: T } | { ok: false; error: string };

const toErr = (e: unknown): { ok: false; error: string } => {
  if (e instanceof Error) return { ok: false, error: e.message };
  return { ok: false, error: String(e) };
};

/** Senkron: veri DÖNMEYEN işler için */
export const tryOk = (fn: () => void): Ok => {
  try {
    fn();
    return { ok: true };
  } catch (e: unknown) {
    return toErr(e);
  }
};

/** Senkron: veri DÖNEN işler için */
export const tryOkData = <T>(fn: () => T): OkData<T> => {
  try {
    return { ok: true, data: fn() };
  } catch (e: unknown) {
    return toErr(e);
  }
};

/** Asenkron: veri DÖNMEYEN işler için */
export const tryOkAsync = async (fn: () => Promise<void>): Promise<Ok> => {
  try {
    await fn();
    return { ok: true };
  } catch (e: unknown) {
    return toErr(e);
  }
};

/** Asenkron: veri DÖNEN işler için */
export const tryOkDataAsync = async <T>(
  fn: () => Promise<T>
): Promise<OkData<T>> => {
  try {
    return { ok: true, data: await fn() };
  } catch (e: unknown) {
    return toErr(e);
  }
};
