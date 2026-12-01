import { GitActivity, GitStats } from "@/infrastructure/components/git";
import {
  Profile,
  RecentExperience,
  Technologies,
} from "@/infrastructure/components/profile";
import { SinglePageStack } from "@/infrastructure/components/profile/SinglePageStack";
import { ScrollShadow } from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { FloatingActionBar, Footer, Header } from "../../components/layout";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (!tab) return;
    const map: Record<string, string> = {
      career: "experience",
      certifications: "certifications",
      projects: "projects",
      contact: "contact",
    };
    const target = map[tab];
    if (!target) return;
    params.delete("tab");
    const qs = params.toString();
    const next = `${window.location.pathname}${qs ? `?${qs}` : ""}#${target}`;
    window.history.replaceState(null, "", next);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <div className="pattern-dots absolute flex h-full w-full items-center justify-center">
        <div className="lg:bg-custom-background max mx-auto h-full max-h-[1366px] w-full max-w-[1920px] rounded-xl bg-transparent p-2 sm:p-4">
          <div className="flex h-full w-full flex-col gap-5 pb-8 lg:flex-row lg:pb-0">
            <ScrollShadow
              hideScrollBar
              className="relative w-full shrink-0 space-y-3 p-3 sm:space-y-2.5 sm:p-0 lg:w-[40%] lg:pb-14"
            >
              <FloatingActionBar />
              <Header />
              <Profile />
              <RecentExperience />
              <Technologies />
              <div className="hidden sm:block">
                <GitStats />
              </div>
              <GitActivity />
              <div className="hidden lg:block">
                <Footer />
              </div>
            </ScrollShadow>
            <ScrollShadow
              hideScrollBar
              className="w-full min-w-0"
            >
              <SinglePageStack />
            </ScrollShadow>
          </div>
        </div>
      </div>
    </>
  );
}
