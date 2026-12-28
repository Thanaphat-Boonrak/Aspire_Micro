"use client";
import { searchQuestion } from "@/app/lib/actions/question-actions";
import { Question } from "@/app/lib/types";
import { ListBox, SearchField } from "@heroui/react";

import { useEffect, useRef, useState } from "react";

export default function SearchInput() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Question[] | null>(null);
  const [showDropDown, setShowDropDown] = useState<boolean>(false);
  const timeOutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (timeOutRef.current) clearTimeout(timeOutRef.current);

    if (!query) {
      setResults(null);
      setShowDropDown(false);
      return;
    }

    timeOutRef.current = setTimeout(async () => {
      setLoading(true);
      const { data: questions } = await searchQuestion(query);
      setResults(questions);
      setLoading(false);
      setShowDropDown(true);
    }, 300);
  }, [setResults, setShowDropDown, query]);

  const onAction = () => {
    setResults(null);
    setQuery("");
  };

  return (
    <div className=" flex flex-col w-full">
      <SearchField className="flex-1  mx-6" name="search">
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
        </SearchField.Group>
      </SearchField>
      {showDropDown && results && (
        <div className="absolute top-full z-50 bg-default shadow-lg border-2 border-defalut-foreground">
          {!loading && results.length === 0 && <span>No Result</span>}
          {!loading && results.length > 0 && (
            <ListBox
              className="flex max-w-3xl flex-col overflow-x-auto overflow-y-auto"
              onAction={onAction}
              items={results}
            >
              {(question) => (
                <ListBox.Item
                  href={`/questions/${question.id}`}
                  className="flex flex-row  items-center gap-3  py-4 outline-none hover:bg-surface-secondary focus:bg-surface-secondary"
                  id={question.id}
                >
                  <div className="flex flex-col h-14 min-w-15 justify-center items-center border border-success rounded-md">
                    <span className="font-semibold tabular-nums">{question.answerCount}</span>
                    <span className="text-xs">answers</span>
                  </div>
                  <div className="">
                    <div className="font-semibold  l">{question.title}</div>
                    <div className="text-xs opacity-60 line-clamp-2">{question.content}</div>
                  </div>
                </ListBox.Item>
              )}
            </ListBox>
          )}
        </div>
      )}
    </div>
  );
}
