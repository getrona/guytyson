import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Guy Tyson",
  robots: "noindex, nofollow",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
