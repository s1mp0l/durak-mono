import { TNil } from "../types/TNil.ts";
import { TExplicitAny } from "@/shared/utils/types/TAny.ts";
import { TArrayNotEmpty } from "@/shared/utils/types/TArrayMinLength.ts";

const isNil = (value: TExplicitAny): value is TNil => value === null || value === undefined;

const isNotNil = <T>(value: T): value is Exclude<T, TNil> => !isNil(value);

/**
 * @deprecated
 *
 * Use `getNotNil` from `@sb/utils` instead.
 */
const deprecatedGetNotNil = <T = TExplicitAny>(value: T, name: string = "unknown"): Exclude<T, TNil> => {
  if (isNotNil<T>(value)) {
    return value;
  }

  throw new Error(`Value "${name}" is nil.`);
};

const getNotNil = <T = TExplicitAny>(
  value: T,
  context: TArrayNotEmpty<string>,
  entity: string,
): Exclude<T, TNil> => {
  if (isNotNil<T>(value)) {
    return value;
  }

  throw new Error(`[GetNotNil] Context: [${context.join(" › ")}]; Entity: [${entity}].`);
};

export {
  isNil,
  isNotNil,
  getNotNil,
  deprecatedGetNotNil,
};
