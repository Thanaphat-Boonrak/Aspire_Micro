import { Answer } from "@/app/lib/types";
import { Avatar } from "@heroui/react";
import { timeAgo } from "@/app/lib/utils";

type Props = {
  answer: Answer;
};
export default function AnswerFooter({ answer }: Props) {
  return (
    <div className="mt-4 flex justify-end">
      <div className="flex basis-2/5 flex-col gap-2 rounded-lg bg-surface-secondary border-default-foreground border px-3 py-2">
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <Avatar.Fallback className="bg-default-foreground text-default">
                {answer.userDisplayName.charAt(0).toUpperCase()}
              </Avatar.Fallback>
            </Avatar>
            <div className="flex flex-col items-start">
              <span>{answer.userDisplayName}</span>
              <span className="text-sm font-semibold tabular-nums">42</span>
            </div>
          </div>
          <span className="text-sm font-extralight self-end">
            Answered {timeAgo(answer.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}
