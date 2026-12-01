import { ResumeModal } from "@/infrastructure/components/profile";
import { SocialsModal } from "./socials-modal";
import { Button, toast, useOverlayState } from "@heroui/react";
import { BadgePlus, FileUser, Mail, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export const FloatingActionBar = () => {
  const { theme, setTheme } = useTheme();
  const resumeModal = useOverlayState();
  const socialsModal = useOverlayState();

  const emailAddress = "hello@jadecabrera.com";

  function handleCopy() {
    navigator.clipboard.writeText(emailAddress).then(() => {
      toast("Email address copied to clipboard!", {
        variant: "accent",
        actionProps: {
          children: "Dismiss",
          onPress: () => toast.clear(),
          variant: "tertiary",
        },
      });
    });
  }

  return (
    <>
      <div className="fixed inset-x-0 bottom-2 z-10 flex items-center justify-center sm:hidden">
        <div className="bg-background flex w-max items-center gap-1 rounded-xl p-1 shadow-xl">
          <Button
            onClick={handleCopy}
            variant="tertiary"
            className="text-foreground rounded-lg bg-transparent"
            aria-label="Copy email address"
          >
            <Mail />
          </Button>
          <Button
            onClick={socialsModal.open}
            variant="tertiary"
            className="text-foreground rounded-lg bg-transparent"
            aria-label="Open socials"
          >
            <BadgePlus />
          </Button>
          <Button
            variant="tertiary"
            onClick={resumeModal.open}
            className="text-foreground rounded-lg bg-transparent"
            aria-label="View resume"
          >
            <FileUser />
          </Button>
          <Button
            variant="tertiary"
            onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-foreground rounded-lg bg-transparent"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Sun /> : <Moon />}
          </Button>
        </div>
      </div>

      <ResumeModal
        isOpen={resumeModal.isOpen}
        onOpenChange={resumeModal.setOpen}
      />
      <SocialsModal
        isOpen={socialsModal.isOpen}
        onOpenChange={socialsModal.setOpen}
      />
    </>
  );
};
