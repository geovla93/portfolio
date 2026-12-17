import { Badge } from "@/components/ui/badge";

export function Technologies({ names }: { names: readonly string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {names.map((name) => (
        <li key={name} className="flex">
          <Badge variant="secondary">{name}</Badge>
        </li>
      ))}
    </ul>
  );
}
