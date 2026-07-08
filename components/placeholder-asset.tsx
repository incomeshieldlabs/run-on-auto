import { VisualAsset } from "@/components/visual-asset";

type PlaceholderAssetProps = {
  filename: string;
  label: string;
  tone?: "dark" | "light";
  priority?: boolean;
  aspectClassName?: string;
};

export function PlaceholderAsset({
  filename,
  label,
  tone = "dark",
  priority = false,
  aspectClassName,
}: PlaceholderAssetProps) {
  return (
    <VisualAsset
      filename={filename}
      label={label}
      tone={tone}
      priority={priority}
      aspectClassName={aspectClassName}
    />
  );
}
