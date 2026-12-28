import { getQuestion } from "@/app/lib/actions/question-actions";
import { handleError } from "@/app/lib/utils";
import QuestionsHeader from "./QuesitonsHeader";
import QuestionsCard from "./QuestionsCard";

export default async function QuestionsPage({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  const params = await searchParams;
  const { data: questions, error } = await getQuestion(params?.tag);
  if (error || !questions) throw handleError(error as { message: string; status?: number });
  return (
    <>
      <QuestionsHeader total={questions.length} tag={params?.tag} />
      {questions.map((question) => (
        <div
          key={question.id}
          className="py-4  border-default-foreground not-last:border-b w-full flex"
        >
          <QuestionsCard question={question} />
        </div>
      ))}
    </>
  );
}
