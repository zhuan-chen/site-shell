# Environment variables

## Files

Environment variables stay on each site. Committed env files carry no secrets.
An env file whose name ends in `.local` stays untracked and is the place for a
secret. `site/.gitignore` holds this rule. Start that file from this:

```gitignore
# An env file whose name ends in .local holds a secret.
.env*.local
```

## Schemas

The schemas are split between this repository and the site repository.
`env/schema.ts` defines `baseEnvSchema`, the schema every site shares.
`site/env/schema.ts` defines `siteEnvSchema`, the schema this site owns. Start
that file from this:

```ts
// The schema of environment variables this site owns.

import { object } from "remix/data-schema"

const siteEnvShape = {
  // `<key>: <schema>` pairs
}

export const siteEnvSchema = object(siteEnvShape, { unknownKeys: "strip" })
```

Both `baseEnvSchema` and `siteEnvSchema` pass `{ unknownKeys: "strip" }`, so a
key the shape does not name, such as `PATH` on `process.env`, is allowed and
stays out of the parsed value.

`env/process-env.ts` adds the output of `baseEnvSchema` and `siteEnvSchema` to
`ProcessEnv`, the interface of `process.env`. A named read such as
`process.env.NODE_ENV` or the literal `process.env["NODE_ENV"]` has that
schema's output type.
