"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className={className}
    >
      {pending ? "Saving..." : label}
    </button>
  );
}
