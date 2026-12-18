import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountUp } from "@/animations/CountUp";
import { Marquee } from "@/animations/Marquee";
import { Reveal } from "@/animations/Reveal";
import { Container } from "@/components/layout/Container";
import { Avatar, AvatarStack } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Field } from "@/components/ui/Field";
import { Heading } from "@/components/ui/Heading";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Text } from "@/components/ui/Text";
import { Textarea } from "@/components/ui/Textarea";
import { InteractiveDemos } from "./InteractiveDemos";

export const metadata: Metadata = { title: "Components", robots: { index: false, follow: false } };

/** Internal catalogue of every component. Hidden in production unless NEXT_PUBLIC_ENABLE_DEV_PAGES=true. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-line border-t py-12" aria-labelledby={`dev-${title}`}>
      <h2 id={`dev-${title}`} className="text-green m-0 mb-6 text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ComponentsPage() {
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_ENABLE_DEV_PAGES !== "true")
    notFound();

  return (
    <Container className="pt-36 pb-24">
      <Eyebrow>Internal</Eyebrow>
      <Heading
        as="h1"
        size="display"
        lines={["Component library", "Every building block"]}
        reveal="immediate"
      />
      <Text variant="lead" className="mt-6">
        Everything built in Phase 2, in one place. Hover, tab and resize to check each state.
      </Text>

      <Block title="Typography">
        <Heading lines={["Section heading", "with a yellow second line"]} />
        <Text variant="lead" className="mt-5">
          Lead paragraph in muted green-grey at 17 to 19 pixels.
        </Text>
        <Text className="mt-3">Body text at 16 pixels with a 1.65 line height.</Text>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="green">Green</Button>
          <Button variant="yellow">Yellow</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="green" size="sm">
            Small
          </Button>
          <Button variant="green" magnetic>
            Magnetic
          </Button>
          <Button variant="green" arrow={false}>
            No arrow
          </Button>
          <div className="bg-green rounded-3xl p-3">
            <Button variant="white">White</Button>
          </div>
          <div className="bg-green rounded-3xl p-3">
            <Button variant="ghost">Ghost</Button>
          </div>
        </div>
      </Block>

      <Block title="Badges, chips and avatars">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="green">Verified</Badge>
          <Badge tone="yellow">New</Badge>
          <Badge>Cream</Badge>
          <Badge tone="outline">Outline</Badge>
          <Chip>Remote friendly</Chip>
          <Avatar name="Ada Lovelace" size={44} />
          <AvatarStack
            people={[
              { name: "Ada Lovelace" },
              { name: "Grace Hopper" },
              { name: "Alan Turing" },
              { name: "Linus Torvalds" },
              { name: "Margaret Hamilton" },
            ]}
          />
        </div>
      </Block>

      <Block title="Cards">
        <div className="grid gap-5 sm:grid-cols-3">
          <Card>Plain card</Card>
          <Card spotlight>Spotlight card: move the pointer over it</Card>
          <Card spotlight tilt>
            Tilt card: also leans toward the pointer
          </Card>
        </div>
      </Block>

      <Block title="Forms">
        <div className="grid max-w-[640px] gap-5">
          <Field label="Work email" required hint="We never share it">
            <Input type="email" placeholder="you@company.com" />
          </Field>
          <Field label="Email with error" error="Enter a valid email address">
            <Input type="email" defaultValue="nope" />
          </Field>
          <Field label="Service">
            <Select
              placeholder="Select a service"
              options={[
                { value: "hire", label: "Hire talent" },
                { value: "eor", label: "Employer of Record" },
              ]}
            />
          </Field>
          <Field label="Message">
            <Textarea placeholder="Tell us about your team" />
          </Field>
          <Checkbox label="I agree to the terms" />
        </div>
      </Block>

      <Block title="Interactive">
        <InteractiveDemos />
      </Block>

      <Block title="Motion">
        <div className="grid gap-10">
          <Marquee
            label="Logos"
            duration={30}
            items={["Paystack", "Flutterwave", "Moniepoint", "OPay", "PalmPay"].map((n) => (
              <span key={n} className="text-green text-2xl font-medium tracking-[-0.02em]">
                {n}
              </span>
            ))}
            className="border-line border-y py-5"
          />
          <div className="text-green flex flex-wrap gap-12 text-[54px] font-semibold tracking-[-0.03em]">
            <CountUp value="1,200+" />
            <CountUp value="98%" />
            <CountUp value="$4.5M" />
          </div>
          <Reveal stagger className="grid gap-4 sm:grid-cols-3">
            <Card>Reveal 1</Card>
            <Card>Reveal 2</Card>
            <Card>Reveal 3</Card>
          </Reveal>
        </div>
      </Block>
    </Container>
  );
}
