// @types/node declares ProcessEnv, the interface of process.env, as a bag of
// strings. This file adds the output of baseEnvSchema and siteEnvSchema to that
// interface.
//
// This file is .ts so the type checker checks the augmentation. With
// skipLibCheck on in tsconfig.json, type checking of .d.ts files is skipped. If
// this file were a .d.ts, the checker would still load it, and a type error in
// this augmentation would change ProcessEnv with no diagnostic.
// See: https://www.typescriptlang.org/tsconfig/#skipLibCheck

import type { InferOutput } from "remix/data-schema"

import type { siteEnvSchema } from "#/site/env/schema.ts"

import type { baseEnvSchema } from "./schema.ts"

// The imports make this file a module. A top-level `declare namespace NodeJS`
// would stay private to the file, so the augmentation sits inside
// `declare global`.
declare global {
  namespace NodeJS {
    interface ProcessEnv
      extends
        InferOutput<typeof baseEnvSchema>,
        InferOutput<typeof siteEnvSchema> {}
  }
}
