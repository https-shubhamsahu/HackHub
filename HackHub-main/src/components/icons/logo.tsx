import Image from 'next/image';
import logo from './logo.png';

export function Logo(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="flex items-center justify-center gap-2" {...props}>
      <Image
        src={logo}
        alt="HackHub Logo"
        width={32}
        height={32}
        className="text-primary-foreground"
      />
      <div className="hidden sm:inline-block">
        <span className="font-headline text-2xl font-bold text-primary">
          Hack
        </span>
        <span className="font-headline text-2xl font-bold text-foreground">
          Hub
        </span>
      </div>
    </div>
  );
}
