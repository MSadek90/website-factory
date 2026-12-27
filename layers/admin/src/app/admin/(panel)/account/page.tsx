import { FormWithMessage } from "@/components/admin/FormWithMessage";
import { adminUi } from "@/lib/admin-ui";
import { requireAdmin } from "@/lib/auth";
import { changePassword } from "../../actions";

export default async function AccountPage() {
  const admin = await requireAdmin();
  return (
    <div className="max-w-md">
      <h1 className="text-3xl">{adminUi.account}</h1>
      <p className="mt-1 mb-6 text-muted"><bdi>{admin.email}</bdi></p>
      <FormWithMessage action={changePassword} submit={adminUi.changePassword}>
        <label className="grid gap-1.5">{adminUi.currentPassword}<input name="current" type="password" required autoComplete="current-password" dir="ltr" className="field" /></label>
        <label className="grid gap-1.5">{adminUi.newPassword}<input name="next" type="password" required minLength={10} autoComplete="new-password" dir="ltr" className="field" /></label>
      </FormWithMessage>
    </div>
  );
}
