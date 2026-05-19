import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { ToolInvocationBadge } from "../ToolInvocationBadge";

describe("ToolInvocationBadge — str_replace_editor", () => {
  test("shows 'Creating <filename>' for create command", () => {
    render(
      <ToolInvocationBadge
        toolName="str_replace_editor"
        args={{ command: "create", path: "/components/Button.jsx" }}
        state="call"
      />
    );
    expect(screen.getByText("Creating Button.jsx")).toBeDefined();
  });

  test("shows 'Editing <filename>' for str_replace command", () => {
    render(
      <ToolInvocationBadge
        toolName="str_replace_editor"
        args={{ command: "str_replace", path: "/App.jsx" }}
        state="call"
      />
    );
    expect(screen.getByText("Editing App.jsx")).toBeDefined();
  });

  test("shows 'Editing <filename>' for insert command", () => {
    render(
      <ToolInvocationBadge
        toolName="str_replace_editor"
        args={{ command: "insert", path: "/Form.jsx" }}
        state="call"
      />
    );
    expect(screen.getByText("Editing Form.jsx")).toBeDefined();
  });

  test("shows 'Reading <filename>' for view command", () => {
    render(
      <ToolInvocationBadge
        toolName="str_replace_editor"
        args={{ command: "view", path: "/lib/utils.ts" }}
        state="call"
      />
    );
    expect(screen.getByText("Reading utils.ts")).toBeDefined();
  });

  test("shows green dot when state is result with a result value", () => {
    const { container } = render(
      <ToolInvocationBadge
        toolName="str_replace_editor"
        args={{ command: "create", path: "/App.jsx" }}
        state="result"
        result="ok"
      />
    );
    expect(container.querySelector(".bg-emerald-500")).toBeTruthy();
  });

  test("shows spinner when state is call", () => {
    const { container } = render(
      <ToolInvocationBadge
        toolName="str_replace_editor"
        args={{ command: "create", path: "/App.jsx" }}
        state="call"
      />
    );
    expect(container.querySelector(".animate-spin")).toBeTruthy();
  });
});

describe("ToolInvocationBadge — file_manager", () => {
  test("shows 'Deleting <filename>' for delete command", () => {
    render(
      <ToolInvocationBadge
        toolName="file_manager"
        args={{ command: "delete", path: "/components/Old.jsx" }}
        state="call"
      />
    );
    expect(screen.getByText("Deleting Old.jsx")).toBeDefined();
  });

  test("shows 'Renaming <from> → <to>' for rename command", () => {
    render(
      <ToolInvocationBadge
        toolName="file_manager"
        args={{ command: "rename", path: "/Button.jsx", new_path: "/components/Button.jsx" }}
        state="call"
      />
    );
    expect(screen.getByText("Renaming Button.jsx → Button.jsx")).toBeDefined();
  });
});

describe("ToolInvocationBadge — unknown tool", () => {
  test("falls back to raw tool name", () => {
    render(
      <ToolInvocationBadge
        toolName="some_unknown_tool"
        args={{ command: "create", path: "/foo.js" } as any}
        state="call"
      />
    );
    expect(screen.getByText("some_unknown_tool")).toBeDefined();
  });
});
