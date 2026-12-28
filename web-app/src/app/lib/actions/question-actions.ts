"use server";

import { fetchClient } from "@/app/lib/fetchClient";
import { Question } from "@/app/lib/types";
export const getQuestion = async (tag?: string) => {
  let url = "/questions";
  if (tag) url += "?tag=" + tag;
  return fetchClient<Question[]>(url, "GET");
};

export const getQuestionById = async (id: string) => {
  return fetchClient<Question>(`/questions/${id}`, "GET");
};

export async function searchQuestion(query: string) {
  return fetchClient<Question[]>(`/search?query=${query}`, "GET");
}
