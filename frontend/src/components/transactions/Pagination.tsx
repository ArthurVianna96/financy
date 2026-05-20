import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";

export function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  const items = useMemo(() => {
    const max = 5;
    if (pageCount <= max) {
      return Array.from({ length: pageCount }, (_, index) => index + 1);
    }
    const start = Math.max(1, Math.min(page - 2, pageCount - (max - 1)));
    return Array.from({ length: max }, (_, index) => start + index);
  }, [page, pageCount]);

  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Página anterior"
      >
        <ChevronLeft />
      </Button>
      {items.map((item) => (
        <Button
          key={item}
          variant={item === page ? "default" : "ghost"}
          size="icon-sm"
          onClick={() => onChange(item)}
          aria-label={`Página ${item}`}
          aria-current={item === page ? "page" : undefined}
        >
          {item}
        </Button>
      ))}
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
        aria-label="Próxima página"
      >
        <ChevronRight />
      </Button>
    </div>
  );
}
