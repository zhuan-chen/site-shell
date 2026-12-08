# Test

## Name

Follow
[Remix's testing guide](https://github.com/remix-run/remix/blob/remix@3.4.0/packages/remix/guides/13-testing.md?plain=1#L63-L69)
and write each test with `describe` and `it`:

```ts
describe("getAlbum", () => {
  it("finds an album by id", async () => {
    let album = await getAlbum("thriller")

    assert.equal(album?.title, "Thriller")
  })
})
```

`describe("getAlbum")` reads as "describe getAlbum". `describe` is a verb, as a
function name usually is, and the call describes the unit under test.

Write each case with `it`. `it` is the subject referring to the unit, and the
string argument is the rest of the sentence: `it("finds an album by id")` reads
as "it finds an album by id". The case continues the description that
`describe("getAlbum")` started. Start the string argument with a lowercase verb
and do not add a period.

`suite` and `test` are aliases for `describe` and `it` as implemented by
[Remix's test framework](https://github.com/remix-run/remix/blob/remix@3.4.0/packages/test/src/lib/framework.ts#L210-L213).
`suite("getAlbum")` reads as "suite getAlbum", a suite named `getAlbum`.
`test("finds an album by id")` reads as "test finds an album by id", a sentence
about the test. Use `describe` and `it`. They read as a description of the unit.
