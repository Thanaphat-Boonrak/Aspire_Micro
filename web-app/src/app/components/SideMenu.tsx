"use client";

import { HomeIcon, QuestionMarkCircleIcon, TagIcon, UserIcon } from "@heroicons/react/16/solid";
import { ListBox, ListBoxItem } from "@heroui/react";
import { usePathname } from "next/navigation";

export const SideMenu = () => {
  const pathName = usePathname();

  const navLinks = [
    { key: "home", icon: HomeIcon, text: "Home", href: "/" },
    { key: "questions", icon: QuestionMarkCircleIcon, text: "Questions", href: "/questions" },
    { key: "tags", icon: TagIcon, text: "Tags", href: "/tags" },
    { key: "session", icon: UserIcon, text: "User Session", href: "/session" },
  ];

  return (
    <ListBox
      aria-label="Navigation links"
      variant="default"
      items={navLinks}
      className="sticky top-20"
    >
      {({ key, href, text, icon: Icon }) => {
        const isActive = href === pathName;

        return (
          <ListBoxItem
            key={key}
            href={href}
            textValue={text}
            className={isActive ? "bg-default text-default-foreground font-semibold" : ""}
          >
            <Icon className="size-6 shrink-0" />
            <span>{text}</span>
          </ListBoxItem>
        );
      }}
    </ListBox>
  );
};
