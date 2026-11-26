# Node.js

[Node.js](https://nodejs.org) is the JavaScript runtime for this repository. It
runs the web server, along with Remix's tooling for development and testing.

## Why

One major motivation for using Remix is to stick with the web platform instead
of a framework's own version of it (see
[`remix.md`](remix.md#web-platform-first) for details). On the server, that
means web APIs, such as `Request`, `Response`, `URL`, and `FormData`, that
Node.js, Bun, and Deno all provide, so a site's own code rarely touches anything
specific to its runtime.

Anything runtime-specific shows up in only two places:

1. The server entry, which uses `node:http` and `remix/node-fetch-server` to
   connect the runtime's server to `router.fetch()`.

2. The tooling that runs, reloads, and tests the code. In
   [Remix's starter template](https://github.com/remix-run/remix/tree/remix@3.3.0/template),
   TypeScript and JSX run through `node --import remix/node-tsx`, and hot
   reloading comes from `remix/node-hmr`, which uses Node.js module hooks; the
   CLI and test runner are written against Node.js built-in modules too.

So choosing a runtime here mostly means choosing tooling, and Remix's tooling is
built on Node.js.

## Install

pnpm installs Node.js: `pnpm install` installs the version in `engines.runtime`
as the `node` package, links its binary at `node_modules/.bin/node`, and records
its checksum in the lockfile.

Install Node.js only this way, not on its own or globally with pnpm, so that
`engines.runtime` stays the source of truth for the version. Package scripts
already use this copy. To run Node.js directly, use `pnpm exec node`, which
installs first if `node_modules` is missing or out of date.

Any other installation makes the version depend on how and where Node.js runs,
because a bare `node` uses whatever is first on `PATH`:

- A Node.js installed on its own ignores `engines.runtime`.

- A global Node.js from `pnpm runtime set node <version> -g` lands in pnpm's
  global bin directory, which the standalone script added to `PATH` when it
  installed pnpm. Since pnpm 12, inside a project that pins a runtime, as this
  repository does, it runs the pinned version; elsewhere, it runs `<version>`.

With neither, a bare `node` fails with "command not found" instead of running
the wrong version.

## Imports

`package.json` maps a `#/` prefix to this repository's root in its `imports`
field (see
[subpath imports](https://nodejs.org/api/packages.html#subpath-imports)). An
`imports` key that starts with `#/` needs Node.js 24.14.0 or later on the 24
release line, or Node.js 25.4.0 or later. When to use `#/` is in
[`import.md`](../conventions/import.md#specifier).

```json
"imports": {
  "#/*": "./*"
}
```

On the server, `node-tsx` leaves the specifier as written, and Node.js resolves
`#/` through `imports`. With `module` set to `NodeNext`, the type checker
resolves imports as Node.js does. In the browser, `remix/assets` compiles each
file on its own, and its resolver follows `imports`.

A `paths` entry in `tsconfig.json` can alias the same prefix, but TypeScript
does not rewrite a `paths` match into the import. `node-tsx` runs the source as
written, so Node.js never reads `paths`. Frameworks such as Next.js and React
Router can use `paths` for the run, because a bundler resolves that alias before
the code runs. Remix does not bundle, so the specifier stays as written (see
[Religiously Runtime](https://github.com/remix-run/remix/blob/remix@3.3.0/packages/remix/guides/01-start-here.md?plain=1#L18)).

When both `imports` and `paths` are set, Node.js follows the `imports` target
while the type checker and the `remix/assets` resolver follow the `paths`
target. The same target keeps them on one file, and divergent targets lead them
to different files. This repository keeps only `imports`, so Node.js, the type
checker, and the resolver share one target.

## Upgrade

Change the version in `engines.runtime`. When the major version changes, also
change `@types/node` to that major version, so its types match the Node.js
version that runs. Then run `pnpm install`.
