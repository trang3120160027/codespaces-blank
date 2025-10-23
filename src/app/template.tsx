import { RedirectToast } from "@/components/redirect-toast";

export default function TemplatePage({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <>{children}</>
      <RedirectToast />
    </>
  );
}
