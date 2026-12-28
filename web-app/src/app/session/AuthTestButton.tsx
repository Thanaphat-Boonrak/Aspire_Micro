"use client";
import { Button } from "@heroui/react";
import { authError } from "@/app/lib/actions/error-actions";
import { handleError, successToast } from "@/app/lib/utils";

export default function AuthTestButton() {
  const onClick = async () => {
    const { data, error } = await authError();
    if (error) handleError(error);
    if (data) successToast(data);
  };
  return (
    <Button onPress={() => onClick()} variant="primary" type="button">
      Test Auth
    </Button>
  );
}
