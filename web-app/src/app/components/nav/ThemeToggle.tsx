"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/16/solid";
import { Button } from "@heroui/react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      isIconOnly
      variant="outline"
      onPress={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <span className="in-data-[theme=dark]:hidden">
        <MoonIcon className="size-4" />
      </span>
      <span className="hidden in-data-[theme=dark]:block">
        <SunIcon className="size-4" />
      </span>
    </Button>
  );
}
