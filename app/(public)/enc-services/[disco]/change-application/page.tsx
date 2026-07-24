import { redirect } from "next/navigation";
import { ENC_COMPANIES, getEncCompanyById } from "@/lib/data/encServices";

export async function generateStaticParams() {
  return ENC_COMPANIES.map((c) => ({ disco: c.id }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ disco: string }> };

export default async function Page({ params }: Props) {
  const { disco } = await params;
  const company = getEncCompanyById(disco);
  if (!company) redirect("/change-application");
  redirect(`/${disco}-change-application`);
}