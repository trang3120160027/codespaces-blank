"use client";

import { ErrorBoundary } from "react-error-boundary";
import { ReactNode } from "react";
import { Placeholder } from "@/components/placeholder";

interface ClientErrorBoundaryProps {
  children: ReactNode;
}

const ClientErrorBoundary = ({ children }: ClientErrorBoundaryProps) => {
  return (
    <ErrorBoundary
      fallbackRender={({ error }: { error: Error }) => (
        <Placeholder label={error.message || "Something went wrong"} />
      )}
    >
      {children}
    </ErrorBoundary>
  );
};

export default ClientErrorBoundary;
