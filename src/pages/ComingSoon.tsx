import { PageIntro } from "../components/ui/PageIntro";
import { Underline } from "../components/ui/Underline";
import { Button } from "../components/ui/Button";

// Temporary page used while each section of the redesign is being built
export default function ComingSoon({ crumb }: { crumb: string }) {
  return (
    <>
      <PageIntro
        crumb={crumb}
        title={
          <>
            {crumb} is <Underline>on its way</Underline>.
          </>
        }
        intro="We're rebuilding this page as part of the new InnoHealth website. Check back soon."
      />
      <div className="mx-auto max-w-[1200px] px-4 pt-8 lg:px-10">
        <Button to="/" withArrow>
          Back to home
        </Button>
      </div>
    </>
  );
}
