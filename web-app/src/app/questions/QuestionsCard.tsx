import Link from "next/link";
import { Question } from "@/app/lib/types";
import { Avatar, Chip, cn } from "@heroui/react";
import { CheckIcon } from "@heroicons/react/16/solid";
import { timeAgo } from "@/app/lib/utils";

type Props = {
  question: Question;
};
export default function QuestionsCard({ question }: Props) {
  return (
    <div className="flex gap-6 px-6">
      <div className="flex flex-col items-end text-sm gap-3 min-w-[6rem]">
        <div>
          {question.votes} {question.votes === 1 ? "vote" : "votes"}
        </div>
        <div
          className={cn(
            "flex justify-end rounded",
            question.answerCount > 0 && "border-success border-2",
            question.hasAcceptedAnswer && "bg-success text-success-foreground",
          )}
        >
          <span className={cn("flex items-center gap-2", question.answerCount > 0 && "p-1")}>
            {question.hasAcceptedAnswer && <CheckIcon className="h-4 w-4" strokeWidth={4} />}
            {question.answerCount} {question.answerCount === 1 ? "answer" : "answers"}
          </span>
        </div>

        <div>
          {question.viewCount} {question.viewCount === 1 ? "view" : "views"}
        </div>
      </div>
      <div className="flex flex-1 justify-between min-h-[8rem]">
        <div className="flex flex-col gap-2">
          <Link
            href={`/questions/${question.id}`}

            className="font-semibold  hover:underline first-letter:uppercase"
          >
            {question.title}
          </Link>
          <div className="line-clamp-2" dangerouslySetInnerHTML={{ __html: question.content }} />
          <div className="flex justify-between pt-2">
            <div className="flex gap-2">
              {question.tagSlugs.map((slug) => (
                <Link key={slug} href={`/questions?tag=${slug}`}>
                  <Chip className="bg-default-foreground text-default">{slug}</Chip>
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2 divide-x  divide-default-foreground text-sm pe-3">
              <div className="pr-2">
                <Avatar className="h-6 w-6 bg-default-foreground  text-default">
                  {question.askerDisplayName.charAt(0).toUpperCase()}
                </Avatar>
              </div>
              <Link href={`/profiles/${question.askerId}`} className="px-2 pr-3 hover:underline">
                {question.askerDisplayName}
              </Link>
              <span className="text-muted">{timeAgo(question.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
