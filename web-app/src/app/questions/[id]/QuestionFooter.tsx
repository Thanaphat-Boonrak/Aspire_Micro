import Link from "next/link";
import { Avatar, Chip } from "@heroui/react";
import { Question } from "@/app/lib/types";
import { timeAgo } from "@/app/lib/utils";

type Props = {
  question: Question;
};

export default function QuestionFooter({ question }: Props) {
  return (
    <div className="mt-6  flex justify-between gap-4">
      <div className="flex flex-col self-end">
        <div className="flex flex-wrap gap-2">
          {question.tagSlugs.map((tag) => (
            <Link key={tag} href={`/questions?tag=${tag}`}>
              <Chip className="bg-default-foreground text-default">{tag}</Chip>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex basis-2/5 flex-col gap-2 rounded-lg bg-surface-secondary border-default-foreground border px-3 py-2">
        <div className="flex justify-between gap-2">
          <div className="flex gap-2 items-center ">
            <Avatar className="h-6 w-6">
              <Avatar.Fallback className="bg-default-foreground text-default">
                {question.askerDisplayName.charAt(0).toUpperCase()}
              </Avatar.Fallback>
            </Avatar>

            <div className="flex flex-col items-start">
              <span>{question.askerDisplayName}</span>
              <span className="text-sm font-semibold tabular-nums">42</span>
            </div>
          </div>
          <span className="text-sm font-extralight  self-end">
            Asked {timeAgo(question.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}
