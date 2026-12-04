/**
 * Foundations / Forest — the Forest theme (SSB, dark only) on the design system's components.
 *
 * Where it goes: react/src/foundations/Forest.stories.tsx, beside Overview.stories.tsx and Colour.stories.tsx.
 * Imports come from src/index.ts (the public surface), as every other story's do.
 *
 * The toolbar is pinned to Brand SSB, Theme dark for these stories (Forest exists only there), and the
 * decorator adds data-palette="forest" to <html>. Once the Palette toolbar item is in preview.tsx
 * (preview-palette.tsx), every other page (Colour, Type, each component) can be viewed in Forest too.
 *
 * Forest is switched on at <html> (data-brand="ssb" data-theme="dark" data-palette="forest"), never on a
 * wrapper: dropdowns, menus and dialogs render at the end of <body> and would miss a wrapper. The decorator
 * below does that for each story and puts <html> back when you leave it.
 *
 * Until Forest is in the token build, the story injects Forest's CSS itself (forest.styles.ts, generated
 * from docs/forest/). It is a TypeScript string rather than a .css import, so this file compiles under any
 * tsconfig and needs nothing else in the repo. Once tokens.generated.css carries Forest and theme.css the
 * utility changes, delete forest.styles.ts and the two lines marked below.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
// React in scope: the design system compiles JSX the classic way (React.createElement, for React 16)
import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardEyebrow,
  CardTitle,
  Checkbox,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldControl,
  FieldHelp,
  FieldLabel,
  Heading,
  Input,
  Link,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
} from '../index';
import { forestCss } from './forest.styles'; // delete once Forest is in the token build

/* ── Forest on <html> for the length of a story ─────────────────────────────────────────────────── */
const ATTRS = { brand: 'ssb', theme: 'dark', palette: 'forest' } as const;
const SERIF =
  'https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,200..900&display=swap';

function ForestFrame({ children }: { children: React.ReactNode }) {
  const [on, setOn] = React.useState(false);
  React.useLayoutEffect(() => {
    // Forest's CSS, once per page (delete once Forest is in the token build)
    if (!document.getElementById('ssx-forest-css')) {
      const style = Object.assign(document.createElement('style'), { id: 'ssx-forest-css', textContent: forestCss });
      document.head.appendChild(style);
    }
    const html = document.documentElement;
    const before = Object.fromEntries(Object.keys(ATTRS).map((k) => [k, html.dataset[k]]));
    Object.assign(html.dataset, ATTRS);
    document.body.style.background = 'var(--surface-page)';
    setOn(true);
    return () => {
      for (const [k, v] of Object.entries(before)) {
        if (v === undefined) delete html.dataset[k];
        else html.dataset[k] = v;
      }
      document.body.style.background = '';
    };
  }, []);
  // the serif, until the design system's fonts.css ships it
  React.useEffect(() => {
    if (document.querySelector(`link[href="${SERIF}"]`)) return;
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: SERIF });
    document.head.appendChild(link);
  }, []);
  // the repo's preview decorator already wraps each story in a padded div on --surface-page
  return on ? <>{children}</> : null;
}

const meta = {
  title: 'Foundations/Forest',
  parameters: { layout: 'fullscreen' },
  // Forest is SSB dark only: pin the toolbar so the story never renders on another brand or theme.
  // `palette` keeps the Palette toolbar item (preview-palette.tsx) from switching Forest back off.
  globals: { brand: 'ssb', theme: 'dark', palette: 'forest' },
  decorators: [
    (Story) => (
      <ForestFrame>
        <Story />
      </ForestFrame>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/* ── shared pieces ──────────────────────────────────────────────────────────────────────────────── */
const stack = { display: 'grid', gap: 24, maxWidth: 720 } as const;
const row = { display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' } as const;
const label = { display: 'flex', gap: 8, alignItems: 'center', color: 'var(--content-primary)' } as const;

function Components({ id }: { id: string }) {
  return (
    <div style={stack}>
      <p className="type-eyebrow" style={{ color: 'var(--content-eyebrow, var(--content-brand))' }}>
        Admissions 2027
      </p>
      <h1 className="type-hero" style={{ color: 'var(--content-primary)' }}>
        Build a business while you study
      </h1>
      <Heading as="h2" size="display">
        A four-year programme for builders
      </Heading>
      <Text size="lg" tone="secondary">
        A lead paragraph, in the lead size and the secondary ink.
      </Text>
      <Text>
        Body text at the body size and line height. <Link href="#">A link inside it</Link> reads in the accent.
      </Text>
      <Text size="sm" tone="secondary">
        Meta text: 12 Dec 2026 · 4 min read
      </Text>
      <div style={{ ...row, gap: 24, alignItems: 'baseline' }}>
        <span className="type-billboard-md" style={{ color: 'var(--content-primary)' }}>
          ₹2Cr
        </span>
        <span className="type-billboard-sm" style={{ color: 'var(--content-primary)' }}>
          1,200+
        </span>
      </div>
      <div style={row}>
        <Button variant="primary">Apply now</Button>
        <Button variant="secondary">Download brochure</Button>
        <Button variant="tertiary">Learn more</Button>
        <Button variant="neutral">Neutral</Button>
        <Button variant="danger">Delete</Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
      </div>
      <div style={{ ...row, gap: 8 }}>
        <Badge tone="default">Default</Badge>
        <Badge tone="brand">Brand</Badge>
        <Badge tone="solid">Solid</Badge>
        <Badge tone="success">Success</Badge>
        <Badge tone="warning">Warning</Badge>
        <Badge tone="danger">Danger</Badge>
        <Badge tone="info">Info</Badge>
        <Badge tone="accent">Accent</Badge>
        <Badge tone="highlight">Highlight</Badge>
      </div>
      <Card>
        <CardBody>
          <CardEyebrow>Curriculum</CardEyebrow>
          <CardTitle as="h3">Run a real business in year one</CardTitle>
          <CardDescription>Card text on the card surface, with a hairline edge.</CardDescription>
        </CardBody>
      </Card>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <FieldControl>
          <Input placeholder="you@example.com" />
        </FieldControl>
        <FieldHelp>We'll send the application link here.</FieldHelp>
      </Field>
      <Select>
        <SelectTrigger id={`${id}-intake`} aria-label="Intake">
          <SelectValue placeholder="Choose an intake" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">Intake 1</SelectItem>
          <SelectItem value="2">Intake 2</SelectItem>
        </SelectContent>
      </Select>
      <div style={{ ...row, gap: 24 }}>
        <label style={label}>
          <Checkbox defaultChecked /> Checked
        </label>
        <label style={label}>
          <Checkbox /> Not checked
        </label>
        <label style={label}>
          <Switch defaultChecked /> On
        </label>
        <label style={label}>
          <Switch /> Off
        </label>
      </div>
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Year 1</TabsTrigger>
          <TabsTrigger value="b">Year 2</TabsTrigger>
        </TabsList>
        <TabsContent value="a">
          <Text tone="secondary">Year one content.</Text>
        </TabsContent>
        <TabsContent value="b">
          <Text tone="secondary">Year two content.</Text>
        </TabsContent>
      </Tabs>
      <Accordion type="single" collapsible defaultValue="q1">
        <AccordionItem value="q1">
          <AccordionTrigger>When does the 2027 batch start?</AccordionTrigger>
          <AccordionContent>An accordion answer in the body size.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>Is there an entrance test?</AccordionTrigger>
          <AccordionContent>Another answer.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

/* ── stories ────────────────────────────────────────────────────────────────────────────────────── */

/** Every common component on the Forest ground. */
export const Overview: Story = { render: () => <Components id="overview" /> };

/** A green band (`data-palette="forest-band"` on a section): the same components a step greener. */
export const GreenBand: Story = {
  render: () => (
    <section data-palette="forest-band" style={{ padding: 32, borderRadius: 8 }}>
      <Components id="band" />
    </section>
  ),
};

/** Menus, dropdowns and dialogs open outside the page's sections; they must still be Forest. */
export const Overlays: Story = {
  render: () => (
    <div style={stack}>
      <Text tone="secondary">Open each one: all three should show Forest's green, not grey.</Text>
      <div style={row}>
        <Select>
          <SelectTrigger id="overlay-intake" aria-label="Intake" style={{ width: 240 }}>
            <SelectValue placeholder="Dropdown" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Intake 1</SelectItem>
            <SelectItem value="2">Intake 2</SelectItem>
          </SelectContent>
        </Select>
        <Menu>
          <MenuTrigger asChild>
            <Button variant="secondary">Menu</Button>
          </MenuTrigger>
          <MenuContent>
            <MenuItem>Download brochure</MenuItem>
            <MenuItem>Request a callback</MenuItem>
          </MenuContent>
        </Menu>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="primary">Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply for 2027</DialogTitle>
              <DialogDescription>A dialog on the Forest overlay.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldControl>
                  <Input placeholder="you@example.com" />
                </FieldControl>
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button variant="primary">Continue</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  ),
};

/** The type roles, each on its Forest size, face and weight. */
export const Typography: Story = {
  render: () => {
    const roles: [string, string, string][] = [
      ['type-hero', 'Hero · serif 400 · 34 → 56', 'Build a business while you study'],
      ['type-display', 'Section title · serif 370 · 28 → 44', 'A four-year programme for builders'],
      ['type-billboard-md', 'Figure · serif 400', '₹2Cr'],
      ['type-h1', 'Sub-heading · sans 500', 'Sub-heading one'],
      ['type-h2', 'Sub-heading · sans 500', 'Sub-heading two'],
      ['type-h3', 'Card title · sans 500 · 17 → 18', 'Run a real business in year one'],
      ['type-body-lg', 'Lead · 16 → 18', 'A lead paragraph sets up the section in one or two lines.'],
      ['type-body', 'Body · 15', 'Body text carries the section, at a comfortable reading size.'],
      ['type-body-sm', 'Meta · 13', '12 Dec 2026 · 4 min read'],
      ['type-eyebrow', 'Eyebrow · 12 caps · 500 · accent', 'Admissions 2027'],
    ];
    return (
      <div style={{ ...stack, gap: 32 }}>
        {roles.map(([cls, note, sample]) => (
          <div key={cls} style={{ display: 'grid', gap: 6 }}>
            <span className="type-caption" style={{ color: 'var(--content-secondary)' }}>
              {cls} — {note}
            </span>
            <span
              className={cls}
              style={{
                color: cls === 'type-eyebrow' ? 'var(--content-eyebrow, var(--content-brand))' : 'var(--content-primary)',
              }}
            >
              {sample}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

/** The core colour tokens, each with the value it resolves to. */
export const Colours: Story = {
  render: () => {
    const tokens = [
      'surface-page',
      'surface-subtle',
      'surface-default',
      'surface-hover',
      'surface-active',
      'surface-brand-subtle',
      'surface-brand-solid',
      'content-primary',
      'content-secondary',
      'content-brand',
      'content-eyebrow',
      'border-subtle',
      'border-raised',
      'border-control',
      'border-focus',
      'action-primary-bg',
      'action-primary-bg-hover',
      'action-primary-bg-active',
      'action-primary-fg',
      'field-placeholder',
    ];
    const [values, setValues] = React.useState<Record<string, string>>({});
    React.useEffect(() => {
      const cs = getComputedStyle(document.documentElement);
      setValues(Object.fromEntries(tokens.map((t) => [t, cs.getPropertyValue(`--${t}`).trim()])));
    }, []);
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, maxWidth: 960 }}>
        {tokens.map((t) => (
          <div key={t} style={{ display: 'grid', gap: 8 }}>
            <div
              style={{
                height: 56,
                borderRadius: 8,
                background: `var(--${t})`,
                border: '1px solid var(--border-raised)',
              }}
            />
            <span className="type-body-sm" style={{ color: 'var(--content-primary)' }}>
              {t}
            </span>
            <span className="type-caption" style={{ color: 'var(--content-secondary)', fontFamily: 'var(--font-family-mono)' }}>
              {values[t] || '…'}
            </span>
          </div>
        ))}
      </div>
    );
  },
};
