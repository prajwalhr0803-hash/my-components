/**
 * Chat demos: Message, Bubble, Attachment, Marker, Trace,
 * MessageScroller, and Questionnaire.
 *
 * These parts compose into AI chat surfaces. MessageScroller owns
 * scroll following. Bubble owns message surface styles.
 */
import { useState } from "react"
import {
  ActivityIcon,
  BellIcon,
  CheckIcon,
  FileIcon,
  FileTextIcon,
  GlobeIcon,
  ImageIcon,
  InfoIcon,
  SearchIcon,
  TriangleAlertIcon,
} from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { ComponentBlock, DemoRow, Section } from "./Section"

const bubbleVariantsList = [
  "default",
  "secondary",
  "muted",
  "tinted",
  "outline",
  "ghost",
  "destructive",
] as const

/** Two-step questionnaire: one choice item, one free-text item. */
function QuestionnaireDemo() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <div className="w-full max-w-md rounded-lg border p-4">
      <Questionnaire
        items={[
          { name: "drink", choices: [{ value: "tea" }, { value: "coffee" }] },
          { name: "note" },
        ]}
        onSubmit={(event) => {
          // Keep the demo on the page. A real app posts the answers.
          event.preventDefault()
          setSubmitted(true)
        }}
      >
        {/* The wrapper types children as ReactNode, so the primitive
            renders its own current/total text with no children. */}
        <QuestionnaireProgress />
        <QuestionnaireItem name="drink">
          <QuestionnaireTitle>Pick a drink</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tea">Tea</QuestionnaireChoice>
            <QuestionnaireChoice value="coffee">Coffee</QuestionnaireChoice>
          </QuestionnaireChoices>
        </QuestionnaireItem>
        <QuestionnaireItem name="note">
          <QuestionnaireTitle>Anything else?</QuestionnaireTitle>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="questionnaire-note">Note</Label>
            <QuestionnaireInput id="questionnaire-note" placeholder="Optional note" />
          </div>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>
      {submitted ? (
        <p className="mt-3 text-sm text-muted-foreground">Submitted. Check the console in a real app integration.</p>
      ) : null}
    </div>
  )
}

export function ChatShowcase() {
  return (
    <Section
      id="chat"
      title="Chat and AI surfaces"
      description="Messages, bubbles, attachments, traces, and a stepped questionnaire."
    >
      <ComponentBlock title="Message">
        <DemoRow label="Start and end alignment">
          <MessageGroup className="w-full max-w-md">
            <Message align="start">
              <MessageAvatar>
                <Avatar size="sm"><AvatarFallback>BO</AvatarFallback></Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader>Bot</MessageHeader>
                <p className="px-3">Here is the summary you asked for.</p>
                <MessageFooter>10:24 AM</MessageFooter>
              </MessageContent>
            </Message>
            <Message align="end">
              <MessageAvatar>
                <Avatar size="sm"><AvatarFallback>YO</AvatarFallback></Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader>You</MessageHeader>
                <p className="px-3">Thanks, that helps.</p>
                <MessageFooter>10:25 AM</MessageFooter>
              </MessageContent>
            </Message>
          </MessageGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Bubble">
        <DemoRow label="Variants">
          {bubbleVariantsList.map((variant) => (
            <Bubble key={variant} variant={variant} align="start">
              <BubbleContent>{variant}</BubbleContent>
            </Bubble>
          ))}
        </DemoRow>
        <DemoRow label="With reactions">
          <BubbleGroup className="w-80">
            <Bubble align="start">
              <BubbleContent>Ship it today?</BubbleContent>
              <BubbleReactions side="bottom" align="start">
                <span>👍 3</span>
              </BubbleReactions>
            </Bubble>
            <Bubble align="end" variant="secondary">
              <BubbleContent>Yes, deploying now.</BubbleContent>
            </Bubble>
          </BubbleGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Attachment">
        <DemoRow label="States and sizes">
          <Attachment state="done">
            <AttachmentMedia variant="icon"><FileTextIcon /></AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>report.pdf</AttachmentTitle>
              <AttachmentDescription>2 MB · done</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove report" />
            </AttachmentActions>
          </Attachment>
          <Attachment state="uploading" size="sm">
            <AttachmentMedia variant="icon"><FileIcon /></AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>photo.png</AttachmentTitle>
              <AttachmentDescription>Uploading…</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
          <Attachment state="error" size="xs">
            <AttachmentMedia variant="icon"><TriangleAlertIcon /></AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>broken.zip</AttachmentTitle>
              <AttachmentDescription>Upload failed</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </DemoRow>
        <DemoRow label="Image media and vertical">
          <Attachment orientation="vertical" state="done">
            <AttachmentMedia variant="image">
              <img src="https://picsum.photos/seed/chat/96/96" alt="Random thumbnail" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>image.jpg</AttachmentTitle>
            </AttachmentContent>
          </Attachment>
        </DemoRow>
        <DemoRow label="Group (scroll row)">
          <AttachmentGroup className="max-w-md">
            {[1, 2, 3].map((n) => (
              <Attachment key={n} state="done">
                <AttachmentMedia variant="icon"><ImageIcon /></AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>shot-{n}.png</AttachmentTitle>
                  <AttachmentDescription>800 KB</AttachmentDescription>
                </AttachmentContent>
              </Attachment>
            ))}
          </AttachmentGroup>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Marker">
        <DemoRow label="Variants">
          <div className="flex w-full max-w-md flex-col gap-3">
            <Marker>
              <MarkerIcon><InfoIcon /></MarkerIcon>
              <MarkerContent>Default marker</MarkerContent>
            </Marker>
            <Marker variant="separator">
              <MarkerIcon><BellIcon /></MarkerIcon>
              <MarkerContent>Separator marker</MarkerContent>
            </Marker>
            <Marker variant="border">
              <MarkerContent>Border marker</MarkerContent>
            </Marker>
            <Marker render={<a href="#chat" />}>
              <MarkerContent>Link marker</MarkerContent>
            </Marker>
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Trace">
        <DemoRow label="Statuses">
          <Trace className="w-full max-w-md">
            <TraceLine>
              <TraceIcon><SearchIcon /></TraceIcon>
              <TraceTitle>Read file</TraceTitle>
              <TraceDescription>src/App.tsx</TraceDescription>
            </TraceLine>
            <TraceLine status="running">
              <TraceIcon><ActivityIcon /></TraceIcon>
              <TraceTitle>Running tests</TraceTitle>
            </TraceLine>
            <TraceLine status="pending">
              <TraceTitle>Deploy preview</TraceTitle>
            </TraceLine>
            <TraceLine status="error">
              <TraceIcon><TriangleAlertIcon /></TraceIcon>
              <TraceTitle>Build failed</TraceTitle>
            </TraceLine>
          </Trace>
        </DemoRow>
        <DemoRow label="Collapsible detail">
          <Trace className="w-full max-w-md">
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceIcon><GlobeIcon /></TraceIcon>
                <TraceTitle>Fetched 3 sources</TraceTitle>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                <p>example.com/docs, vite.dev, tailwindcss.com</p>
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceLine>
              <TraceIcon><CheckIcon /></TraceIcon>
              <TraceTitle>Answer ready</TraceTitle>
            </TraceLine>
          </Trace>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="MessageScroller">
        <DemoRow label="Following scroll container">
          <MessageScrollerProvider>
            <MessageScroller className="h-64 w-96 rounded-lg border">
              <MessageScrollerViewport aria-label="Conversation">
                <MessageScrollerContent>
                  <MessageScrollerItem messageId="m1">First message in the thread.</MessageScrollerItem>
                  <MessageScrollerItem messageId="m2">Second message with a bit more text to scroll.</MessageScrollerItem>
                  <MessageScrollerItem messageId="m3" scrollAnchor>
                    Latest message. The scroller follows it.
                  </MessageScrollerItem>
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton direction="end" />
            </MessageScroller>
          </MessageScrollerProvider>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Questionnaire">
        <DemoRow label="Two steps with progress">
          <QuestionnaireDemo />
        </DemoRow>
        <DemoRow label="Plain input beside the flow">
          <Input placeholder="Outside the questionnaire" className="w-64" />
        </DemoRow>
      </ComponentBlock>
    </Section>
  )
}
