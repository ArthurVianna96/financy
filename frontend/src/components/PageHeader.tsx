import { Plus } from "lucide-react";
import { Button } from "./ui/button";

interface PageHeaderProps {
  title: string;
  description: string;
  ctaText: string;
  onCtaClick: () => void;
}

export default function PageHeader({
  title,
  description,
  ctaText,
  onCtaClick,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <Button
        onClick={onCtaClick}
        className="text-sm font-normal h-[36px] rounded-[8px]"
      >
        <Plus />
        {ctaText}
      </Button>
    </div>
  );
}
