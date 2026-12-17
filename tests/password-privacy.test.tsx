import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import {
  AuthLocaleProvider,
  en,
  formatMessage,
  ko,
  PasswordField,
} from "../src/react/index.js";

afterEach(cleanup);

function field(locked = false) {
  return (
    <AuthLocaleProvider locale="ko-KR">
      <PasswordField label={ko.password} readOnly={locked} />
      <button type="button">Next</button>
    </AuthLocaleProvider>
  );
}

it("allows movement within the field and conceals on exit or Escape without clearing input", async () => {
  const user = userEvent.setup();
  render(field());
  const input = screen.getByLabelText<HTMLInputElement>(ko.password);
  const toggle = screen.getByRole("button", { name: ko.showPassword });
  expect(toggle.getAttribute("aria-controls")).toBe(input.id);
  expect(input.closest<HTMLElement>("[lang]")?.lang).toBe("ko-KR");
  await user.type(input, "sample");
  await user.click(toggle);
  await user.click(input);
  expect(input.type).toBe("text");
  expect(input.getAttribute("spellcheck")).toBe("false");
  await user.keyboard("{Escape}");
  expect(input.type).toBe("password");
  await user.click(toggle);
  await user.tab();
  expect(input.type).toBe("password");
  expect(input.value).toBe("sample");
});

it("conceals on backgrounding and never restores visibility after a pending operation", () => {
  const view = render(field());
  const input = screen.getByLabelText<HTMLInputElement>(ko.password);
  const toggle = screen.getByRole("button", { name: ko.showPassword });
  fireEvent.click(toggle);
  expect(input.type).toBe("text");
  fireEvent.blur(window);
  expect(input.type).toBe("password");
  fireEvent.click(toggle);
  fireEvent(document, new Event("visibilitychange"));
  expect(input.type).toBe("password");
  fireEvent.click(toggle);
  view.rerender(field(true));
  expect(input.type).toBe("password");
  view.rerender(field());
  expect(input.type).toBe("password");
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
});

it("keeps template variables and only replaces own properties", () => {
  for (const key of Object.keys(en) as (keyof typeof en)[]) {
    expect(JSON.stringify(ko[key]).match(/\{\w+\}/g)).toEqual(
      JSON.stringify(en[key]).match(/\{\w+\}/g),
    );
  }
  expect(formatMessage("{constructor} {seconds}", { seconds: 0 })).toBe(
    "{constructor} 0",
  );
});
