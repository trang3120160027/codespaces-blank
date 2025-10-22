"use client";

import { deleteCookieByKey, getCookieByKey } from "@/actions/cookies";
import { useEffect } from "react";
import { toast } from "sonner";

const RedirectToast = () => {
  useEffect(() => {
    const fetchAndDeleteToast = async () => {
      const toastMessage = await getCookieByKey("toast");

      if (toastMessage) {
        toast.success(toastMessage);
        await deleteCookieByKey("toast");
      }
    };

    fetchAndDeleteToast();
  }, []);

  return null;
};

export { RedirectToast };
