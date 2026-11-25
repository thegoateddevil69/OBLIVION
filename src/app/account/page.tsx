import AccountForm from "./account-form";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string | string[] }>;
}) {
  const { mode } = await searchParams;
  return <AccountForm signUp={mode === "signup"} />;
}
