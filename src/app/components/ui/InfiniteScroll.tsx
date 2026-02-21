import { cn } from "@/app/components/ui/utils";

interface InfiniteScrollProps {
  items: string[];
  className?: string;
  speed?: number;
}

export function InfiniteScroll({ items, className, speed = 25 }: InfiniteScrollProps) {
  return (
    <div className={cn("overflow-hidden py-6 flex", className)}>
      <div
        className="flex items-center gap-12 animate-marquee whitespace-nowrap"
        style={{ animationDuration: `${speed}s` }}
      >
        {[...items, ...items].map((item, index) => (
          <span key={index} className="text-xl opacity-60 whitespace-nowrap" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
