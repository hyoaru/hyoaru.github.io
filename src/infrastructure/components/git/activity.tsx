import { ScrollShadow } from "@heroui/react";
import { AsyncBoundary } from "../ui";
import { GitActivityCalendar } from "./activity-calendar";

export const GitActivity = () => {
  return (
    <div className="bg-background flex items-center overflow-x-scroll overflow-y-hidden rounded-xl p-1 sm:h-46">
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
