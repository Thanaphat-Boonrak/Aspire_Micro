"use client";

import { Button } from "@heroui/react";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  retry,
}: {
  error: Error & { status: number };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-full items-center justify-center px-6">
      <div className="space-y-6 text-center">
        <h1 className="text-5xl font-bold" role="alert">
          Something went wrong
        </h1>
        <h3 className="text-3xl  text-red-500 ">{error.message}</h3>
        <Button
          type="button"
          variant="outline"
          className="border-default-foreground text-default-foreground"
          onPress={retry}
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
