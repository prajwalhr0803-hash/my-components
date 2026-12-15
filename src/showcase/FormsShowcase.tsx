/**
 * Forms demos: Input, Textarea, Label, Field, InputGroup, InputOTP,
 * NativeSelect, Select, Combobox, Checkbox, RadioGroup, Switch,
 * Slider, and Calendar.
 *
 * Form layout follows the FieldGroup + Field pattern. Validation uses
 * data-invalid on Field and aria-invalid on the control.
 */
import { useState } from "react"
import { SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ComponentBlock, DemoRow, Section } from "./Section"

const fruits = ["Apple", "Pear", "Plum", "Peach"]

/** Stateful chips combobox. Selected values render as removable chips. */
function ComboboxChipsDemo() {
  const [values, setValues] = useState<string[]>(["Apple"])
  return (
    <Combobox multiple items={fruits} value={values} onValueChange={setValues}>
      <ComboboxChips>
        {values.map((value) => (
          <ComboboxChip key={value}>{value}</ComboboxChip>
        ))}
        <ComboboxChipsInput placeholder="Add fruit…" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxList>
          {fruits.map((fruit) => (
            <ComboboxItem key={fruit} value={fruit}>
              {fruit}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

/** OTP state so the six-digit demo stays controlled and visible. */
function OtpDemo() {
  const [value, setValue] = useState("")
  return (
    <InputOTP maxLength={6} value={value} onChange={setValue}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}

export function FormsShowcase() {
  return (
    <Section
      id="forms"
      title="Forms"
      description="Inputs, selection controls, and the Field layout pattern. Every control accepts className for one-off customization."
    >
      <ComponentBlock title="Input">
        <DemoRow label="States">
          <Input placeholder="Placeholder" className="w-56" />
          <Input placeholder="Disabled" disabled className="w-40" />
          <Input placeholder="Invalid" aria-invalid className="w-40" />
        </DemoRow>
        <DemoRow label="Custom height and file">
          <Input className="h-11 w-56" placeholder="Tall input" />
          <Input type="file" className="w-56" />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Textarea">
        <DemoRow label="States">
          <Textarea placeholder="Write your message…" rows={3} className="w-72" />
          <Textarea placeholder="Disabled" disabled rows={3} className="w-48" />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Label">
        <DemoRow label="Linked to controls">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="showcase-name">Name</Label>
            <Input id="showcase-name" placeholder="Ada Lovelace" className="w-56" />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="showcase-agree" />
            <Label htmlFor="showcase-agree">I agree to the terms</Label>
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Field">
        <DemoRow label="Vertical with error">
          <FieldGroup className="w-72">
            <Field data-invalid>
              <FieldLabel htmlFor="showcase-email">Email</FieldLabel>
              <Input id="showcase-email" placeholder="you@example.com" aria-invalid />
              <FieldDescription>We never share your email.</FieldDescription>
              <FieldError errors={[{ message: "Enter a valid email address." }]} />
            </Field>
          </FieldGroup>
        </DemoRow>
        <DemoRow label="Horizontal">
          <FieldGroup className="w-80">
            <Field orientation="horizontal">
              <FieldLabel htmlFor="showcase-city">City</FieldLabel>
              <Input id="showcase-city" placeholder="Berlin" />
            </Field>
          </FieldGroup>
        </DemoRow>
        <DemoRow label="Grouped with FieldSet">
          <FieldSet className="w-72">
            <FieldLegend>Notifications</FieldLegend>
            <FieldGroup>
              <Field orientation="horizontal">
                <Switch id="showcase-notify" defaultChecked />
                <Label htmlFor="showcase-notify">Email notifications</Label>
              </Field>
            </FieldGroup>
          </FieldSet>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="InputGroup">
        <DemoRow label="Leading icon and trailing button">
          <InputGroup className="w-80">
            <InputGroupAddon align="inline-start">
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search documentation" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton>Search</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </DemoRow>
        <DemoRow label="Block addons and textarea">
          <div className="flex w-80 flex-col gap-4">
            <InputGroup>
              <InputGroupAddon align="block-start">
                Project name
                <span className="ms-auto">
                  <Kbd>⌘</Kbd>
                </span>
              </InputGroupAddon>
              <InputGroupInput placeholder="my-project" />
            </InputGroup>
            <InputGroup>
              <InputGroupTextarea placeholder="Ask anything…" rows={3} />
              <InputGroupAddon align="block-end">
                <InputGroupButton variant="default" size="sm">
                  Send
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="InputOTP">
        <DemoRow label="Four digits and six digits with separator">
          <InputOTP maxLength={4}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
          <OtpDemo />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="NativeSelect">
        <DemoRow label="Sizes and groups">
          <NativeSelect aria-label="Fruit (native)" className="w-48">
            <NativeSelectOption value="">Pick a fruit</NativeSelectOption>
            <NativeSelectOptGroup label="Citrus">
              <NativeSelectOption value="orange">Orange</NativeSelectOption>
              <NativeSelectOption value="lemon">Lemon</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOption value="apple">Apple</NativeSelectOption>
          </NativeSelect>
          <NativeSelect size="sm" aria-label="Fruit small (native)" className="w-48">
            <NativeSelectOption value="apple">Apple</NativeSelectOption>
            <NativeSelectOption value="pear">Pear</NativeSelectOption>
          </NativeSelect>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Select">
        <DemoRow label="Default and small trigger">
          <Select>
            <SelectTrigger aria-label="Fruit" className="w-48">
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruit</SelectLabel>
                {fruits.map((fruit) => (
                  <SelectItem key={fruit} value={fruit.toLowerCase()}>
                    {fruit}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger size="sm" aria-label="Vegetable" className="w-48">
              <SelectValue placeholder="Pick a vegetable" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="carrot">Carrot</SelectItem>
              <SelectItem value="pea">Pea</SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Combobox">
        <DemoRow label="Autocomplete">
          <div className="w-64">
            <Combobox>
              <ComboboxInput placeholder="Pick a fruit" />
              <ComboboxContent>
                <ComboboxList>
                  {fruits.map((fruit) => (
                    <ComboboxItem key={fruit} value={fruit}>
                      {fruit}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>
        </DemoRow>
        <DemoRow label="Chips (multiple)">
          <div className="w-80">
            <ComboboxChipsDemo />
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Checkbox">
        <DemoRow label="States">
          <div className="flex items-center gap-2">
            <Checkbox id="cb-unchecked" />
            <Label htmlFor="cb-unchecked">Unchecked</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-checked" defaultChecked />
            <Label htmlFor="cb-checked">Checked</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-indeterminate" indeterminate />
            <Label htmlFor="cb-indeterminate">Indeterminate</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="cb-disabled" disabled />
            <Label htmlFor="cb-disabled">Disabled</Label>
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="RadioGroup">
        <DemoRow label="Default and disabled item">
          <RadioGroup defaultValue="card" aria-label="Payment method" className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="card" id="pay-card" />
              <Label htmlFor="pay-card">Card</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="cash" id="pay-cash" />
              <Label htmlFor="pay-cash">Cash</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="transfer" id="pay-transfer" disabled />
              <Label htmlFor="pay-transfer">Bank transfer (soon)</Label>
            </div>
          </RadioGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Switch">
        <DemoRow label="States">
          <Switch aria-label="Off by default" />
          <Switch aria-label="On by default" defaultChecked />
          <Switch aria-label="Disabled" disabled />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Slider">
        <DemoRow label="Single, range, disabled">
          <div className="flex w-full max-w-md flex-col gap-6">
            <Slider defaultValue={[40]} aria-label="Volume" />
            <Slider defaultValue={[20, 80]} aria-label="Price range" />
            <Slider defaultValue={[60]} aria-label="Disabled volume" disabled />
          </div>
        </DemoRow>
        <DemoRow label="Vertical">
          <div className="h-44">
            <Slider orientation="vertical" defaultValue={[30]} aria-label="Vertical volume" />
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Calendar">
        <DemoRow label="Single date">
          <Calendar
            mode="single"
            selected={new Date(2026, 0, 15)}
            defaultMonth={new Date(2026, 0, 15)}
          />
        </DemoRow>
        <DemoRow label="Range and outline buttons">
          <Calendar
            mode="range"
            selected={{ from: new Date(2026, 0, 10), to: new Date(2026, 0, 20) }}
            defaultMonth={new Date(2026, 0, 15)}
            buttonVariant="outline"
          />
        </DemoRow>
      </ComponentBlock>

      <DemoRow label="Form actions">
        <Button>Submit form</Button>
        <Button variant="outline">Cancel</Button>
      </DemoRow>
    </Section>
  )
}
