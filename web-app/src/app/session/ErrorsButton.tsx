"use client";
import { Button } from "@heroui/react";
import { triggerError } from "@/app/lib/actions/error-actions";
import { useTransition } from "react";
import { handleError } from "@/app/lib/utils";

export default function ErrorButtons() {
  const [pending, startTransition] = useTransition();

  const onClick = (code: number) => {
    startTransition(async () => {
      const { error } = await triggerError(code);
      if (error) {
        handleError(error);
      }
    });
  };
  return (
    <div className="flex gap-6">
      {[400, 401, 403, 404, 500].map((code) => (
        <Button
          isPending={pending}
          onPress={() => onClick(code)}
          variant="primary"
          key={code}
          type="button"
        >
          Test {code}
        </Button>
      ))}
    </div>
  );
}
