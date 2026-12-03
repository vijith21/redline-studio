import PageHeader from "@/components/PageHeader";
import Portfolio from "@/components/Portfolio";
import CTA from "@/components/CTA";

export const metadata = { title: "Work", description: "Case studies in branding, web, UI/UX and marketing." };

export default function Work() {
  return (
    <>
      <PageHeader title="Our work" text="Filter by discipline to see how we've helped brands launch, grow and stand out." />
      <Portfolio filterable />
      <CTA />
    </>
  );
}
