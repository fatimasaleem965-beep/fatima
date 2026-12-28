"use client";

import { useId, useState } from "react";
import { isEmail } from "@/lib/email";

type State =
  | { step: "idle" | "sending" }
  | { step: "done"; preview: boolean }
  | { step: "error"; message: string };

const BAD_ADDRESS = "Enter an email address, like reader@example.com.";

/** "Dispatches from the Library", a letter on parchment. Posts to /api/newsletter. */
export function NewsletterDispatch({ headingLevel: Heading = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const id = useId();
  const [state, setState] = useState<State>({ step: "idle" });

  async function submit(form: HTMLFormElement) {
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!isEmail(email)) {
      setState({ step: "error", message: BAD_ADDRESS });
      form.querySelector<HTMLInputElement>("input[name=email]")?.focus();
      return;
    }
    setState({ step: "sending" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: data.get("website") }),
      });
      const reply = (await res.json()) as { status?: string; error?: string };
      if (!res.ok) throw new Error(reply.error);
      setState({ step: "done", preview: reply.status === "preview" });
    } catch (error) {
      const message =
        error instanceof Error && error.message && !(error instanceof TypeError || error instanceof SyntaxError)
          ? error.message
          : "The sign-up could not be sent. Check your connection and try again.";
      setState({ step: "error", message });
    }
  }

  const failed = state.step === "error";

  return (
    <div className="sheet ruled px-6 py-12 text-center sm:px-12 sm:py-16">
      <Heading className="text-3xl sm:text-[2.6rem]">Dispatches from the Library</Heading>
      {state.step === "done" ? (
        <div role="status" className="mx-auto mt-5 max-w-lg text-xl">
          {state.preview ? (
            <p>
              The form works. No newsletter provider is connected yet, so the address was not saved. The
              README explains how to connect one.
            </p>
          ) : (
            <p>You’re on the list. The next letter will come to your inbox.</p>
          )}
        </div>
      ) : (
        <>
          <p className="mx-auto mt-4 max-w-lg text-xl italic text-soft">
            A letter when there is a new review, a new chapter or a good argument. Nothing else.
          </p>
          <form
            noValidate
            className="mx-auto mt-8 max-w-xl"
            onSubmit={(e) => {
              e.preventDefault();
              void submit(e.currentTarget);
            }}
          >
            <label htmlFor={`${id}-email`} className="ui block text-left">
              Email address
            </label>
            <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                aria-invalid={failed || undefined}
                aria-describedby={`${id}-status`}
                className="field flex-1"
                onChange={() => failed && setState({ step: "idle" })}
              />
              <button type="submit" className="button px-8" disabled={state.step === "sending"}>
                {state.step === "sending" ? "Subscribing" : "Subscribe"}
              </button>
            </div>
            {/* A trap for bots. People never see or reach it. */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p id={`${id}-status`} role="alert" className="ui mt-3 min-h-6 text-left text-[#8d2424]">
              {failed && state.message}
            </p>
          </form>
        </>
      )}
    </div>
  );
}
