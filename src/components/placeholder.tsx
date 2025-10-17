import { LucideCircleAlert } from "lucide-react";
import { cloneElement } from "react";

type PlaceholderProps = {
  label: string;
  icon?: React.ReactElement;
  button?: React.ReactNode;
};

const Placeholder = ({
  label,
  icon = <LucideCircleAlert />,
  button = null,
}: PlaceholderProps) => {
  return (
    <div className="flex flex-col flex-1 justify-center items-center gap-y-2">
      {icon &&
        cloneElement(icon, {
          className: "w-12 h-12",
        } as React.HTMLAttributes<SVGElement>)}
      {label && <span>{label}</span>}
      {button}
    </div>
  );
};

export { Placeholder };
