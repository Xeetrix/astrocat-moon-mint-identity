import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText } from "@/hooks/use-copy";

afterEach(() => vi.unstubAllGlobals());

describe("clipboard actions", () => {
  it("waits until the clipboard accepts the actual text", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    await copyText("56xoQj42bPUThuj2RJrSksfbwx2rDML83Qfgdd1qtcat");
    expect(writeText).toHaveBeenCalledWith("56xoQj42bPUThuj2RJrSksfbwx2rDML83Qfgdd1qtcat");
  });
  it("does not report success when permission is denied", async () => {
    vi.stubGlobal("navigator", {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error("Denied")) },
    });
    await expect(copyText("test")).rejects.toThrow("Denied");
  });
});
