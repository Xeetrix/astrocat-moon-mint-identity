import { describe, expect, it } from "vitest";
import { validatePost } from "@/lib/wall";

const ok = { handle: "@cadet", caption: "to the moon", type: "image/png", size: 200_000 };

describe("meme wall post rules", () => {
  it("accepts a normal post", () => {
    expect(validatePost(ok)).toBeNull();
  });

  it("refuses a name that is empty or only spaces", () => {
    expect(validatePost({ ...ok, handle: "" })).toMatch(/1 to 24 characters/);
    expect(validatePost({ ...ok, handle: "    " })).toMatch(/1 to 24 characters/);
  });

  it("refuses a name longer than 24 characters", () => {
    expect(validatePost({ ...ok, handle: "@a".repeat(20) })).toMatch(/1 to 24 characters/);
  });

  it("refuses a picture that isn't an image the wall stores", () => {
    expect(validatePost({ ...ok, type: "image/gif" })).toMatch(/png, jpg or webp/);
    expect(validatePost({ ...ok, type: "application/pdf" })).toMatch(/png, jpg or webp/);
  });

  it("refuses a picture over 8MB", () => {
    expect(validatePost({ ...ok, size: 9 * 1024 * 1024 })).toMatch(/under 8MB/);
    expect(validatePost({ ...ok, size: 8 * 1024 * 1024 })).toBeNull();
  });

  it("refuses a caption over 120 characters", () => {
    expect(validatePost({ ...ok, caption: "x".repeat(121) })).toMatch(/under 120 characters/);
    expect(validatePost({ ...ok, caption: "x".repeat(120) })).toBeNull();
  });
});
