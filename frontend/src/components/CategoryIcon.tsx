import { toPascalCase } from "@/lib/utils";
import { icons, type LucideProps } from "lucide-react";

type CategoryIconProps = LucideProps & {
  name: string | null | undefined;
  fallback?: keyof typeof icons;
};

export function CategoryIcon({
  name,
  fallback = "Circle",
  ...props
}: CategoryIconProps) {
  const key = (name ? toPascalCase(name) : fallback) as keyof typeof icons;
  const Icon = icons[key] ?? icons[fallback];
  return <Icon {...props} />;
}
