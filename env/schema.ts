// The schema of environment variables every site shares.

import { enum_, object } from "remix/data-schema"

const baseEnvShape = {
  // A process sets the NODE_ENV mode, so an env file is the wrong place for it.
  NODE_ENV: enum_([
    // Set by the development process.
    "development",

    // Set by the production process.
    "production",

    // Set by the Remix test runner when it is unset.
    // See: https://github.com/remix-run/remix/blob/remix@3.4.0/packages/test/src/cli.ts#L68-L71
    "test",
  ]),
}

export const baseEnvSchema = object(baseEnvShape, { unknownKeys: "strip" })
