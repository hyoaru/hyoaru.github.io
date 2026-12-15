import { ScrollShadow } from "@heroui/react";
import { AsyncBoundary } from "../ui";
import { GitActivityCalendar } from "./activity-calendar";

export const GitActivity = () => {
  return (
    <div className="flex items-center overflow-x-scroll overflow-y-hidden rounded-xl p-1 sm:h-46 sm:bg-background">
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
