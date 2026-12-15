import { ScrollShadow } from "@heroui/react";
import { AsyncBoundary } from "../ui";
import { GitActivityCalendar } from "./activity-calendar";

export const GitActivity = () => {
  return (
    <div className="flex items-center overflow-x-scroll overflow-y-hidden rounded-xl py-1 sm:h-46 sm:bg-background sm:p-1">
      <ScrollShadow
        orientation="horizontal"
        className="relative h-full w-full"
        size={100}
      >
        <AsyncBoundary>
          <GitActivityCalendar />
        </AsyncBoundary>
      </ScrollShadow>
    </div>
  );
};
