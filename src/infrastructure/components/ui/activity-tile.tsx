import { cn } from "@heroui/styles";

export const ActivityTile = ({
  children,
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) => (
  <div
    className={cn(
      "bg-custom-secondary/40 border-default flex h-full w-full items-center gap-3.5 overflow-hidden rounded-lg border p-1",
      className,
    )}
    {...rest}
  >
    {children}
  </div>
);

const ActivityTileIcon = ({
  children,
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) => (
  <div
    className={cn(
      "border-default bg-custom-secondary/60 text-foreground flex aspect-square h-full items-center justify-center rounded-md border",
      className,
    )}
    {...rest}
  >
    {children}
  </div>
);

const ActivityTileContent = ({
  children,
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) => (
  <div
    className={cn(
      "flex w-full min-w-0 flex-col items-start justify-center",
      className,
    )}
    {...rest}
  >
    {children}
  </div>
);

const ActivityTileContentHeader = ({
  children,
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) => (
  <p className={cn("text-2xs truncate", className)} {...rest}>
    {children}
  </p>
);

const ActivityTileContentBody = ({
  children,
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) => (
  <p
    className={cn(
      "flex w-[80%] min-w-0 justify-center text-xs font-bold sm:justify-start",
      className,
    )}
    {...rest}
  >
    <span className="truncate">{children}</span>
  </p>
);

const ActivityTileContentFooter = ({
  children,
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) => (
  <p
    className={cn(
      "text-2xs flex w-full min-w-0 justify-center sm:justify-start",
      className,
    )}
    {...rest}
  >
    <span className="truncate">{children}</span>
  </p>
);

ActivityTile.Icon = ActivityTileIcon;
ActivityTile.Content = ActivityTileContent;
ActivityTile.ContentHeader = ActivityTileContentHeader;
ActivityTile.ContentBody = ActivityTileContentBody;
ActivityTile.ContentFooter = ActivityTileContentFooter;
