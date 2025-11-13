import { Logo } from "@/components/icons/logo";

export function Footer() {
  return (
    <footer className="border-t py-8 mt-12">
      <div className="container max-w-screen-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} HackHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
