import { Answer } from "@/app/lib/types";
import VotingButton from "./VotingButton";
import AnswerFooter from "./AnswerFooter";

type Props = {
  answer: Answer;
};

export default function AnswerContent({ answer }: Props) {
  return (
    <div className="flex border-b px-6 pb-3">
      <VotingButton accepted={answer.accepted} />
      <div className="flex flex-col">
        <div
          className="ml-6 mt-4 flex-1 prose max-w-none dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: answer.content }}
        />
        <AnswerFooter answer={answer} />
      </div>
    </div>
  );
}
