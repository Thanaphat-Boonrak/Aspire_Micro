"use client";
import { useTagStore } from "@/app/lib/useTagStore";
import TagCard from "./TagCard";
import TagPageHeader from "./TagHeader";

export default function page() {
  const tags = useTagStore((state) => state.tags);
  return (
    <div className="w-full px-6">
      <TagPageHeader />
      <div className="grid grid-cols-3 gap-4">
        {tags?.map((tag) => (
          <TagCard tag={tag} key={tag.id} />
        ))}
      </div>
    </div>
  );
}
