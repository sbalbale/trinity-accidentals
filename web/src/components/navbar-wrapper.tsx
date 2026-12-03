import { getNavbar, NavbarData } from "@/lib/sanity";
import { Navigation } from "./navigation";

export async function NavbarWrapper() {
  let data: NavbarData | null = null;
  try {
    data = await getNavbar();
  } catch (e) {
    console.error("Error fetching navbar:", e);
  }
  return <Navigation data={data} />;
}
