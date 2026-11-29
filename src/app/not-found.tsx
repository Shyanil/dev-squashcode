import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import SiteLayout from "./(site)/layout";

export default function NotFound() {
  return (
    <SiteLayout>
    <PageHero eyebrow="Error 404" title="This Page Took a Wrong Turn." text="The page you are looking for has moved or never existed. Let's get you back on track." scene={{ kind: "orb", shape: "knot", hue: 340 }}>
      <Button href="/" size="lg">Back to home</Button>
      <Button href="/contact" size="lg" variant="ghost">Contact us</Button>
    </PageHero>
    </SiteLayout>
  );
}
