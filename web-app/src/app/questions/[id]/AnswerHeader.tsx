import { Label, ListBox, Select } from "@heroui/react";

type Props = {
  answerCount: number;
};

export default function AnswersHeader({ answerCount }: Props) {
  return (
    <div className="flex items-center justify-between w-full px-6 pt-3">
      <div className="text-2xl">
        {answerCount} {answerCount === 1 ? "Answer" : "Answers"}
      </div>
      <div className="flex items-center gap-3 w-[58%]">
        <Select className=" w-full" defaultValue="highScore">
          <Label className="sr-only">Select sorting</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              <ListBox.Item id="highScore" textValue="highScore">
                Highest score (default)
              </ListBox.Item>
              <ListBox.Item id="created" textValue="date">
                Date created
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>
    </div>
  );
}
