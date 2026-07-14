import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("forwards accessible button behavior", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save profile</Button>);

    fireEvent.click(screen.getByRole("button", { name: "Save profile" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not invoke actions while disabled", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Saving
      </Button>
    );

    fireEvent.click(screen.getByRole("button", { name: "Saving" }));

    expect(onClick).not.toHaveBeenCalled();
  });
});

