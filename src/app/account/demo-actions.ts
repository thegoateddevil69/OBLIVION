"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function enterDemo() {
  (await cookies()).set("oblivion_demo", "guest", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  redirect("/dashboard");
}

export async function leaveDemo() {
  (await cookies()).delete("oblivion_demo");
  redirect("/");
}
