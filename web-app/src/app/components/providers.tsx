"use client";
import { Toast } from "@heroui/react";
import { ThemeProvider } from "next-themes";
import React, { useEffect } from "react";
import { useTagStore } from "@/app/lib/useTagStore";
import { getTags } from "@/app/lib/actions/tag-actions";

export function Providers({ children }: { children: React.ReactNode }) {
  const setTags = useTagStore((state) => state.setTags);
  useEffect(() => {
    const loadtags = async () => {
      const { data } = await getTags();
      if (data) setTags(data);
    };

    loadtags();
  }, [setTags]);
  return (
    <ThemeProvider defaultTheme="system">
      <Toast.Provider placement="bottom end" maxVisibleToasts={3} gap={12} />
      {children}
    </ThemeProvider>
  );
}
