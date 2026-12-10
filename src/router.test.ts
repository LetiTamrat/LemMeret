import { describe, expect, it } from "vitest";
import { parseHash } from "./router";

describe("routes", () => {
  it.each([
    ["", { name: "test" }],
    ["#test", { name: "test" }],
    ["#advice", { name: "advice" }],
    ["#records", { name: "records" }],
    ["#dash", { name: "dash" }],
    ["#set", { name: "set" }],
    ["#about", { name: "about" }],
    ["#record/123", { name: "record", id: "123" }],
    ["#nonsense", { name: "test" }],
  ])("%s", (hash, want) => {
    expect(parseHash(hash)).toEqual(want);
  });
});
