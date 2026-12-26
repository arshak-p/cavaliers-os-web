import { describe, expect, it } from "vitest";
import { moodFor } from "./cursor";

function el(html: string, selector: string): Element {
  document.body.innerHTML = html;
  return document.querySelector(selector)!;
}

describe("moodFor", () => {
  it("is idle with no target or plain content", () => {
    expect(moodFor(null)).toBe("idle");
    expect(moodFor(el("<p>text</p>", "p"))).toBe("idle");
  });

  it("names the client's services on matching links", () => {
    expect(moodFor(el('<a href="/post-job">x</a>', "a"))).toBe("hire");
    expect(moodFor(el('<a href="/jobs"><b>x</b></a>', "b"))).toBe("apply");
    expect(moodFor(el('<a href="/freelancers/amina-bello">x</a>', "a"))).toBe("profile");
    expect(moodFor(el('<a href="/about">x</a>', "a"))).toBe("link");
  });

  it("honours explicit data-cursor values and text fields", () => {
    expect(moodFor(el('<div data-cursor="view"><i>x</i></div>', "i"))).toBe("view");
    expect(moodFor(el('<div data-cursor="drag">x</div>', "div"))).toBe("drag");
    expect(moodFor(el("<input />", "input"))).toBe("text");
    expect(moodFor(el("<button>x</button>", "button"))).toBe("link");
  });
});
