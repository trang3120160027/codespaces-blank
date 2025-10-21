import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";
import { LucideLoaderCircle } from "lucide-react";

type SubmitButtonProps = {
  label: string;
};

const SubmitButton = ({ label }: SubmitButtonProps) => {
  const { pending } = useFormStatus();

  return (
    <Button
      disabled={pending}
      type="submit"
      variant="outline"
      className="cursor-pointer"
    >
      {pending && <LucideLoaderCircle className="animate-spin" />}
      {label}
    </Button>
  );
};

export { SubmitButton };
