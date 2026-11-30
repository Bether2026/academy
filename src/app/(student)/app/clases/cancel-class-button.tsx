"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { cancelOwnClass } from "../actions";

/** Cancelar en dos pasos: el alumno ve si pierde la clase antes de confirmar. */
export function CancelClassButton({ classId, late, hours }: { classId: string; late: boolean; hours: number }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <Button size="sm" variant="outline" type="button" onClick={() => setConfirming(true)}>
        {t.classes.cancelBtn}
      </Button>
    );
  }

  return (
    <form action={cancelOwnClass} className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
      <input type="hidden" name="classId" value={classId} />
      <p className={`w-full text-xs sm:w-auto sm:max-w-64 ${late ? "text-destructive" : "text-muted-foreground"}`}>
        {late ? t.classes.cancelConfirmLate.replace("{hours}", String(hours)) : t.classes.cancelConfirmFree}
      </p>
      <Button size="sm" variant="ghost" type="button" onClick={() => setConfirming(false)}>
        {t.classes.cancelNo}
      </Button>
      <ConfirmButton />
    </form>
  );
}

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <Button size="sm" variant="destructive" type="submit" disabled={pending}>
      {pending ? t.classes.cancelling : t.classes.cancelYes}
    </Button>
  );
}
