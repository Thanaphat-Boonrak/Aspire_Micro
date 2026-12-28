import { getQuestionById } from "@/app/lib/actions/question-actions";
import QuestionDetailedHeader from "./QuestionHeader";
import QuestionContent from "./QuestionContent";
import AnswerContent from "./AnswerContent";
import AnswersHeader from "./AnswerHeader";
import { notFound } from "next/navigation";

type Params = Promise<{ id: string }>;

export default async function QuestionById({ params }: { params: Params }) {
  const { id } = await params;
  const { data: question, error } = await getQuestionById(id);
  if (error) throw error;
  if (!question) return notFound();
  return (
    <>
      <QuestionDetailedHeader question={question} />
      <QuestionContent question={question} />
      {question.answers.length > 0 && <AnswersHeader answerCount={question.answers.length} />}{" "}
      {question.answers.map((ans) => (
        <AnswerContent key={ans.id} answer={ans} />
      ))}
    </>
  );
}
