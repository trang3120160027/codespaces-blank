"use client";

import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";
import { LucideLoaderCircle } from "lucide-react";

type SubmitButtonProps = {
  label?: string;
  disabled?: boolean;
  icon?: React.ReactElement;
};

const SubmitButton = ({ label, disabled, icon }: SubmitButtonProps) => {
  const { pending } = useFormStatus();

  return (
    <Button
      disabled={pending || disabled}
      type="submit"
      variant="default"
      className="cursor-pointer w-full"
    >
      {label}
      {pending ? <LucideLoaderCircle className="animate-spin" /> : icon}
    </Button>
  );
};

export { SubmitButton };
