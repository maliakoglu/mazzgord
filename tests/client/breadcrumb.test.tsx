// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Breadcrumb from "@/components/Breadcrumb";

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("Breadcrumb", () => {
  it("renders navigation without injecting a duplicate JSON-LD block", () => {
    render(<Breadcrumb items={[{ label: "Yeminli Tercüme" }]} />);

    expect(document.querySelector('script[data-breadcrumb-jsonld]')).toBeNull();
    expect(document.querySelector('nav[aria-label="Breadcrumb"]')).not.toBeNull();
  });
});
