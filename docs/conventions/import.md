# Import

## Specifier

Use `#/` or a relative specifier. `#/` points at this repository's root. The map
is the `imports` field in `package.json`, described in
[`nodejs.md`](../dependencies/nodejs.md#imports).

A file is in this repository, or in the site repository mounted at `site/`. For
a file under `site/`, its repository's root is `site/`. For every other file,
its repository's root is this repository's root.

Use `#/` when a relative specifier would climb (i.e., it contains `../`) and
reach either repository's root. Otherwise use a relative specifier.

From `dir-a/nested/foo.ts`:

- `./bar.ts` and `../bar.ts` stay inside `dir-a/` and stay relative.

- `../../bar.ts` and `../../dir-b/bar.ts` climb and reach this repository's
  root, so the specifier is `#/bar.ts` and `#/dir-b/bar.ts`.

From `site/dir-a/nested/foo.ts`:

- `./bar.ts` and `../bar.ts` stay inside `site/dir-a/` and stay relative.

- `../../bar.ts` and `../../dir-b/bar.ts` climb and reach the site repository's
  root, so the specifier is `#/site/bar.ts` and `#/site/dir-b/bar.ts`.

- `../../../bar.ts` and `../../../dir-b/bar.ts` climb through the site
  repository's root and then reach this repository's root, so the specifier is
  `#/bar.ts` and `#/dir-b/bar.ts`.

From a file at this repository's root, every other file is reached without a
climb, so the specifier stays relative.
