"use client";

import { useState, SubmitEvent } from "react";
import { useMutation } from "@tanstack/react-query";

import en from "../../i18n/local/en.json";
import { useTRPC } from "@/trpc/client";

export const NewsletterForm = () => {
  const trpc = useTRPC();

  const [email, setEmail] = useState("");

  const subscribe = useMutation(trpc.newsletter.subscribe.mutationOptions());
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    subscribe.mutate(
      { email },
      {
        onSuccess: () => setEmail(""),
        onError: () => setEmail(""),
      },
    );
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          type="text"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            subscribe.reset();
          }}
          placeholder={en.newsletter.emailPlaceholder}
          required
          className="text-navy placeholder:text-slate-gray h-10 min-w-0 flex-1 bg-white px-4 text-[11px] outline-none"
        />
        <button
          type="submit"
          className="bg-navy hover:text-navy h-10 shrink-0 cursor-pointer px-5 text-[12px] text-white transition-colors duration-300 hover:bg-white/85"
        >
          {en.newsletter.subscribeButton}
        </button>
      </form>

      {subscribe.isError && (
        <p role="alert">
          {subscribe.error.data?.code === "CONFLICT"
            ? en.newsletter.alreadySubscribedMessage
            : en.newsletter.errorMessage}
        </p>
      )}
      {subscribe.isSuccess && <p>{en.newsletter.successMessage}</p>}
    </>
  );
};
