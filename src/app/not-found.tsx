import { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

export const metadata: Metadata = {
  title: "404 – Page Not Found | ToothLuxe Dental Gandhinagar",
  description:
    "The service page you're looking for may have moved or is unavailable. Explore our dental services or return to the ToothLuxe homepage.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
