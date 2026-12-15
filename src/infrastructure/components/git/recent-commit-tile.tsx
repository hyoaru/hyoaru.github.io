import { useGitActions } from "@/infrastructure/hooks/git";
import { cn } from "@heroui/styles";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Github } from "lucide-react";
import { ActivityTile } from "../ui";

const slots = {
  content: {
    variant: {
      compact: "items-center px-2",
      default: "items-start",
    },
  },
};

type GitRecentCommitTileProps = {
  variant?: "compact" | "default";
};

const relativeFrom = (date: Date): string => {
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ["year", 31_536_000],
    ["month", 2_592_000],
    ["week", 604_800],
    ["day", 86_400],
    ["hour", 3_600],
    ["minute", 60],
  ];
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  for (const [unit, secondsPerUnit] of units) {
    const value = Math.trunc(seconds / secondsPerUnit);
    if (Math.abs(value) >= 1) return formatter.format(value, unit);
  }
  return "just now";
};

export const GitRecentCommitTile = ({
  variant = "default",
}: GitRecentCommitTileProps) => {
  const { getRecentCommit } = useGitActions();
  const { data } = useSuspenseQuery(getRecentCommit());
  const isCompact = variant == "compact";

  return (
    <>
      <ActivityTile className="bg-accent/8 relative">
        {isCompact && (
          <div className="absolute inset-0 m-auto overflow-hidden opacity-20">
            <Github className="text-accent absolute -bottom-4 left-2 size-24" />
          </div>
        )}

        {!isCompact && (
          <ActivityTile.Icon className="bg-primary/5 text-accent bg-accent/10 border-transparent">
            <Github className="size-10 lg:size-6 xl:size-8" />
          </ActivityTile.Icon>
        )}
        <ActivityTile.Content className={cn(slots.content.variant[variant])}>
          <ActivityTile.ContentHeader>
            {"Github ･ recent commit"}
          </ActivityTile.ContentHeader>
          <ActivityTile.ContentBody className="text-center sm:text-start">
            {data.sha ? (
              <a
                href={`https://github.com/${data.repository}/commit/${data.sha}`}
                target="_blank"
                rel="noreferrer"
                className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              >
                {data.message ?? data.repository}
              </a>
            ) : (
              data.message ?? data.repository
            )}
          </ActivityTile.ContentBody>
          <ActivityTile.ContentFooter>
            {data.repository}
            {data.branch ? ` ･ ${data.branch}` : ""}
            {` ･ ${relativeFrom(data.createdAt)}`}
          </ActivityTile.ContentFooter>
        </ActivityTile.Content>
      </ActivityTile>
    </>
  );
};
