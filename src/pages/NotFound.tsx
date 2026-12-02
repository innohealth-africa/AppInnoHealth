import { PageIntro } from "../components/ui/PageIntro";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  return (
    <>
      <PageIntro
        crumb="Page not found"
        title="We couldn't find that page."
        intro="The link may be old or mistyped. Let's get you back on track."
      />
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 pt-8 sm:flex-row lg:px-10">
        <Button to="/" withArrow>
          Go to home
        </Button>
        <Button to="/contact" variant="outline">
          Contact us
        </Button>
      </div>
    </>
  );
}
