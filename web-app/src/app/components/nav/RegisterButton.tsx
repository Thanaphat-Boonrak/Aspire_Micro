"use client";

import { Button } from "@heroui/react";
import { signIn } from "next-auth/react";

export default function RegisterButton() {
  return (
    <Button
      variant="outline"
      type="button"
      onPress={() =>
        signIn("keycloak", { redirectTo: "/questions" }, { prompt: "create" })
      }
    >
      Register
    </Button>
  );
}
