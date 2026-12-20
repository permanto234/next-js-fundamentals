"use client";

import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

type ContactFormValues = {
  name: string;
  message: string;
};

export default function ContactForm() {
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit: SubmitHandler<ContactFormValues> = async (data) => {
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer test-token",
        },
        body: JSON.stringify(data),
      });

      const responseData = await response.json();
      setIsError(!response.ok);
      setFeedback(responseData.message || (response.ok ? "Success" : "Request failed"));

      if (response.ok) {
        reset();
      }
    } catch {
      setIsError(true);
      setFeedback("Unable to submit the form");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
      <div className="space-y-2">
        <label htmlFor="contact-name" className="block text-sm font-medium text-white">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          {...register("name", {
            required: "Name is required",
            validate: (value) => value.trim().length > 0 || "Name cannot be blank",
          })}
          className="w-full rounded-lg border border-white/15 bg-black px-3 py-2 text-white outline-none focus:border-white"
        />
        {errors.name && <p className="text-sm text-red-400">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className="block text-sm font-medium text-white">
          Message
        </label>
        <textarea
          id="contact-message"
          {...register("message", {
            required: "Message is required",
            validate: (value) => value.trim().length > 0 || "Message cannot be blank",
          })}
          rows={4}
          className="w-full resize-y rounded-lg border border-white/15 bg-black px-3 py-2 text-white outline-none focus:border-white"
        />
        {errors.message && <p className="text-sm text-red-400">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-white px-4 py-2 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>

      {feedback && (
        <p
          role={isError ? "alert" : "status"}
          className={isError ? "text-red-400" : "text-green-400"}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
