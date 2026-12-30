import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Chatbot } from "@/components/portfolio/Chatbot";

describe("Chatbot", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends a POST request and displays the webhook reply", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ output: "I can help with that." }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<Chatbot />);

    fireEvent.click(screen.getByRole("button", { name: "Open chat assistant" }));
    expect(screen.getByRole("region", { name: "Let’s talk" })).toBeInTheDocument();

    const input = screen.getByRole("textbox", { name: "Write a message..." });
    fireEvent.change(input, { target: { value: "Tell me about the projects" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("Tell me about the projects")).toBeInTheDocument();
    expect(await screen.findByText("I can help with that.")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe(
      "https://emmyportfolio.app.n8n.cloud/webhook/portfolio-chat",
    );
    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Tell me about the projects",
        chatInput: "Tell me about the projects",
      }),
    });
  });

  it("shows a clear error when the webhook responds unsuccessfully", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        text: async () => "",
      }),
    );

    render(<Chatbot />);

    fireEvent.click(screen.getByRole("button", { name: "Open chat assistant" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Write a message..." }), {
      target: { value: "Hello" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText(
        "I couldn’t get a reply. Please try again. Chat request failed (HTTP 503).",
      ),
    ).toBeInTheDocument();
  });

  it("shows a clear error when the production webhook responds with 404", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        text: async () => "",
      }),
    );

    render(<Chatbot />);

    fireEvent.click(screen.getByRole("button", { name: "Open chat assistant" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Write a message..." }), {
      target: { value: "Hello" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText(
        "I couldn’t get a reply. Please try again. Chat request failed (HTTP 404).",
      ),
    ).toBeInTheDocument();
  });
});
