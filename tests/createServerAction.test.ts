import { describe, it, expect } from "vitest";
import { createServerAction } from "../src/index";

describe("createServerAction", () => {
  it("should be defined", () => {
    expect(createServerAction).toBeDefined();
  });
});
