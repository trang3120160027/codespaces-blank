"use client";

import { deleteCookieByKey, getCookieByKey } from "@/actions/cookies";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

const RedirectToast = () => {
  const pathname = usePathname();

  useEffect(() => {
    const fetchAndDeleteToast = async () => {
      const toastMessage = await getCookieByKey("toast");

      if (toastMessage) {
        toast.success(toastMessage);
        await deleteCookieByKey("toast");
      }
    };

    fetchAndDeleteToast();
  }, [pathname]);

  return null;
};

export { RedirectToast };
