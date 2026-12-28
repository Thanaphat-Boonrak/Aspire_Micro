import { Button } from "@heroui/react";
import { ArrowDownCircleIcon, ArrowUpCircleIcon } from "@heroicons/react/24/outline";
import { Question } from "@/app/lib/types";
import VotingButton from "./VotingButton";
import QuestionFooter from "./QuestionFooter";

type Props = {
  question: Question;
};

export default function QuestionContent({ question }: Props) {
  return (
    <div className="flex border-t border-b px-6 pb-3 border-default-foreground">
      <VotingButton question={question} />
      <div className="flex flex-col">
        <div
          className="flex-1 mt-4 ml-6  wrap-break-word"
          dangerouslySetInnerHTML={{ __html: question.content }}
        />
        <QuestionFooter question={question} />
      </div>
    </div>
  );
}
