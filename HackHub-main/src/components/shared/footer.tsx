import { Logo } from "@/components/icons/logo";

export function Footer() {
  return (
    <footer className="border-t border-zinc-500/20 bg-black/20 backdrop-blur-[0.5px] py-8 mt-12">
      <div className="container max-w-screen-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} TarmiTe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
