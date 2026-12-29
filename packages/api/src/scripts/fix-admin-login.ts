import type { ExecArgs } from "@medusajs/framework/types";
import { Modules } from "@medusajs/framework/utils";

export default async function fixAdminLogin({ container }: ExecArgs) {
  const auth = container.resolve(Modules.AUTH);
  const users = container.resolve(Modules.USER);

  const email = process.env.ADMIN_SETUP_EMAIL?.trim();
  if (!email) throw new Error("ADMIN_SETUP_EMAIL must be set");
  const password = process.env.ADMIN_SETUP_PASSWORD;

  if (!password) {
    throw new Error("ADMIN_SETUP_PASSWORD is missing");
  }

  const existingUsers = await users.listUsers({ email });
  const user = existingUsers[0];

  if (!user) {
    throw new Error("Admin user not found");
  }

  const identities = await auth.listProviderIdentities({
    entity_id: email,
    provider: "emailpass",
  });

  if (identities.length > 0) {
    throw new Error("Login identity already exists; no changes made");
  }

  const result = await auth.register("emailpass", {
    body: { email, password },
  });

  if (!result.success || !result.authIdentity) {
    throw new Error("Could not register login identity");
  }

  await auth.updateAuthIdentities({
    id: result.authIdentity.id,
    app_metadata: { user_id: user.id },
  });

  console.log("ADMIN_LOGIN_FIXED");
}
