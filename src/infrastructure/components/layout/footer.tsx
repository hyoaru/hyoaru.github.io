import { toast, Button, useOverlayState } from "@heroui/react";
import { Clipboard } from "lucide-react";
import { SocialsModal } from "./socials-modal";

export const Footer = () => {
  const emailAddress = "hello@jadecabrera.com";
  const modal = useOverlayState();

  function onCopy() {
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
      <div className="bg-background flex items-center justify-between gap-2 rounded-xl p-1 text-sm">
        <div className="relative min-w-0">
          <Button
            size="sm"
            onPress={onCopy}
            variant="tertiary"
            className="max-w-full min-w-0 gap-3 rounded-lg"
          >
            <Clipboard className="text-accent shrink-0" />
            <p className="truncate">{emailAddress}</p>
          </Button>
        </div>
        <Button
          onClick={modal.open}
          size="sm"
          className="shrink-0 gap-3 rounded-lg"
          variant="tertiary"
        >
          <p className="hidden sm:block">Connect with me</p>
          <p className="block sm:hidden">Connect</p>
          <div className="bg-success size-3 rounded-full"></div>
        </Button>
      </div>

      <SocialsModal isOpen={modal.isOpen} onOpenChange={modal.setOpen} />
    </>
  );
};
