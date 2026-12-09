import type { Metadata } from "next";
import { NewsBlogs } from "./components";

export const metadata: Metadata = {
  title: "Zoiko Blogs | Zoiko Telecom",
  description:
    "Practical guides and commentary on broadband, mobile and staying connected — written to help, not to sell.",
};

export default function Page() {
  return <NewsBlogs />;
}
