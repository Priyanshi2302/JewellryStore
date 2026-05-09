import { FormEvent, useState } from "react";
import { Button } from "./Button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("You are on the Rajat Jewellers list.");
    setEmail("");
  }

  return (
    <section className="bg-porcelain py-20 sm:py-24" id="newsletter">
      <div className="section-shell">
        <div className="grid gap-8 border border-linen bg-pearl p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">Private previews</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Receive jewelry care notes, styling guides, wedding inspiration, and festive collection previews.
            </h2>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
            <div className="flex-1">
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                className="focus-ring h-12 w-full border border-taupe/40 bg-porcelain px-4 text-sm text-ink placeholder:text-taupe"
                id="email"
                name="email"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                placeholder="email@example.com"
                required
                type="email"
                value={email}
              />
              {message ? <p className="mt-3 text-sm font-medium text-garnet" role="status">{message}</p> : null}
            </div>
            <Button className="h-12" type="submit">
              Join
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
