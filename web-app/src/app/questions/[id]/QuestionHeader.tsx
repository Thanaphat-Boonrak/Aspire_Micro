import Link from "next/link";
import { Button } from "@heroui/react";
import { Question } from "@/app/lib/types";
import { timeAgo } from "@/app/lib/utils";

type Props = {
  question: Question;
};

export default function QuestionDetailedHeader({ question }: Props) {
  return (
    <div className="flex w-full flex-col gap-4 border-b px-6 pb-4">
      <div className="flex items-start justify-between gap-4">
        <h1 className="first-letter:uppercase text-3xl font-semibold wrap-break-word">
          {question.title}
        </h1>
        <Link href="/questions/ask">
          <Button variant="outline" className="shrink-0">
            Ask Question
          </Button>
        </Link>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-default-foreground">Asked</span>
          <span>{timeAgo(question.createdAt)}</span>
        </div>
        {question.updatedAt && (
          <div className="flex items-center gap-3">
            <span className="text-default-foreground">Modified</span>
            <span>{timeAgo(question.updatedAt)}</span>
          </div>
        )}
        <div className="flex items-center gap-3">
          <span className="text-default-foreground">View</span>
          <span>{question.viewCount}</span>
        </div>
      </div>
    </div>
  );
}
