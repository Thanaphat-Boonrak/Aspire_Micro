"use client";
import { Button, Tabs } from "@heroui/react";
import Link from "next/link";
import { useTagStore } from "@/app/lib/useTagStore";

type Props = {
  tag?: string;
  total: number;
};

export default function QuestionsHeader({ tag, total }: Props) {
  const selectedTag = useTagStore((state) => state.getTagBySlug(tag!));
  const tabs = [
    { key: "newest", label: "Newest" },
    { key: "active", label: "Active" },
    { key: "unanswered", label: "Unanswered" },
  ];

  return (
    <div className="flex w-full flex-col gap-4 border-b border-default-foreground pb-4">
      <div className="flex justify-between px-6">
        <div className="flex flex-col  gap-2">
          <div className="text-3xl font-semibold">{tag ? `[${tag}]` : "Newest Questions"}</div>
          <p className="font-light">{selectedTag?.description}</p>
        </div>
        <Link href="/questions/ask">
          <Button className="bg-surface-secondary text-surface-secondary-foreground">
            Ask Question
          </Button>
        </Link>
      </div>
      <div className="flex justify-between items-center px-6">
        <div>
          {total} {total === 1 ? "Question" : "Questions"}
        </div>
        <Tabs>
          <Tabs.ListContainer>
            <Tabs.List aria-label="Question sort tabs">
              {tabs.map((item) => (
                <Tabs.Tab key={item.key}>{item.label}</Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </Tabs>
      </div>
    </div>
  );
}
