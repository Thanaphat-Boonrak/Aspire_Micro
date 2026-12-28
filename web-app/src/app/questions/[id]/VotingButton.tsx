import { Question } from "@/app/lib/types";
import CheckIcon from "@heroicons/react/16/solid/CheckIcon";
import { ArrowDownCircleIcon, ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/react";
type Props = {
  question?: Question;
  accepted?: boolean;
};
export default function VotingButton({ question, accepted }: Props) {
  return (
    <div className="mt-4 flex shrink-0 flex-col items-center justify-start gap-3">
      <Button
        isIconOnly
        variant="outline"
        aria-label="Upvote question"
        className="group border-default-foreground hover:bg-default-foreground"
      >
        <ArrowUpCircleIcon className="h-7 w-7 transition-colors group-hover:text-background" />
      </Button>

      <span className="text-lg font-semibold ">{question?.votes ?? 0}</span>
      <Button
        isIconOnly
        variant="outline"
        aria-label="Downvote question"
        className="group border-default-foreground hover:bg-default-foreground"
      >
        <ArrowDownCircleIcon className="h-7 w-7 transition-colors group-hover:text-background" />
      </Button>
      {accepted && (
        <Button isIconOnly className="text-success bg-surface-secondary">
          <CheckIcon className="text-sucesss size-10" strokeWidth={4}></CheckIcon>
        </Button>
      )}
    </div>
  );
}
