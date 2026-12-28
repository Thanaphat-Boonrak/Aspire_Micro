"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { Input, InputGroup, Tabs } from "@heroui/react";

export default function TagPageHeader() {
  const tabs = [
    { id: "popular", label: "Popular" },
    { id: "name", label: "Name" },
  ];

  return (
    <div className="flex flex-col w-full gap-4 pb-4">
      <div className="flex flex-col items-start gap-3">
        <div className="text-3xl font-semibold">Tags</div>
        <p>
          A tag is a keyword or label that categorizes your question with other, similar questions.
          Using the right tags makes it easier for others to find and answer your question.
        </p>
      </div>
      <div className="flex items-center justify-between gap-4">
        <InputGroup className="w-fit">
          <InputGroup.Prefix>
            <MagnifyingGlassIcon className="h-5 w-5 text-neutral-500" />
          </InputGroup.Prefix>
          <Input type="search" required placeholder="Search" />
        </InputGroup>

        <Tabs defaultSelectedKey="popular">
          <Tabs.List aria-label="Sort tags">
            {tabs.map((item) => (
              <Tabs.Tab key={item.id} id={item.id}>
                {item.label}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs>
      </div>
    </div>
  );
}
