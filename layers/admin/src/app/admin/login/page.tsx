import { redirect } from "next/navigation";
import { FormWithMessage } from "@/components/admin/FormWithMessage";
import { adminUi } from "@/lib/admin-ui";
import { currentAdmin } from "@/lib/auth";
import { signIn } from "../actions";

export default async function LoginPage() {
  if (await currentAdmin()) redirect("/admin");
  return (
    <main className="mx-auto grid min-h-dvh w-[min(100%-2.5rem,24rem)] content-center gap-6">
      <h1 className="text-3xl">{adminUi.panel}</h1>
      <FormWithMessage action={signIn} submit={adminUi.signIn}>
        <label className="grid gap-1.5">{adminUi.email}<input name="email" type="email" required autoComplete="username" dir="ltr" className="field" /></label>
        <label className="grid gap-1.5">{adminUi.password}<input name="password" type="password" required autoComplete="current-password" dir="ltr" className="field" /></label>
      </FormWithMessage>
    </main>
  );
}
