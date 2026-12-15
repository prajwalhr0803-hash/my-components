/**
 * Feedback demos: Alert, Progress, Skeleton, Toast, Dialog,
 * AlertDialog, Sheet, Drawer, Popover, HoverCard, and Tooltip.
 *
 * Overlay demos use triggers so the page itself stays still. Open one
 * to see the panel. Dialog-based demos always include a Title part.
 */
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Toaster, toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ComponentBlock, DemoRow, Section } from "./Section"

/** One button per toast type. All share the manager from Toaster. */
function ToastDemo() {
  const types = [
    { type: "success", label: "Success", icon: <CircleCheckIcon aria-hidden="true" /> },
    { type: "info", label: "Info", icon: <InfoIcon aria-hidden="true" /> },
    { type: "warning", label: "Warning", icon: <TriangleAlertIcon aria-hidden="true" /> },
    { type: "error", label: "Error", icon: <OctagonXIcon aria-hidden="true" /> },
    { type: "loading", label: "Loading", icon: <Loader2Icon aria-hidden="true" /> },
  ] as const
  return (
    <Toaster>
      <div className="flex flex-wrap gap-3">
        {types.map(({ type, label, icon }) => (
          <Button
            key={type}
            variant="outline"
            onClick={() => toast.add({ type, title: `${label} toast`, description: `A ${type} message.` })}
          >
            {icon}
            {label}
          </Button>
        ))}
      </div>
    </Toaster>
  )
}

export function FeedbackShowcase() {
  return (
    <Section
      id="feedback"
      title="Feedback and overlays"
      description="Status messages, progress, toasts, and floating panels. Open an overlay demo to inspect it."
    >
      <ComponentBlock title="Alert">
        <DemoRow label="Default with action">
          <Alert className="max-w-md">
            <CircleCheckIcon />
            <AlertTitle>Changes saved</AlertTitle>
            <AlertDescription>Your profile is up to date.</AlertDescription>
            <AlertAction>
              <Button size="xs" variant="ghost">Dismiss</Button>
            </AlertAction>
          </Alert>
        </DemoRow>
        <DemoRow label="Destructive">
          <Alert variant="destructive" className="max-w-md">
            <TriangleAlertIcon />
            <AlertTitle>Sync failed</AlertTitle>
            <AlertDescription>Check your connection and try again.</AlertDescription>
          </Alert>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Progress">
        <DemoRow label="With label and value">
          <Progress value={60} className="max-w-sm">
            <ProgressLabel>Uploading files</ProgressLabel>
            <ProgressValue />
          </Progress>
        </DemoRow>
        <DemoRow label="Complete and indeterminate">
          <Progress value={100} className="max-w-sm">
            <ProgressLabel>Done</ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress value={null} className="max-w-sm">
            <ProgressLabel>Working…</ProgressLabel>
          </Progress>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Skeleton">
        <DemoRow label="Placeholder card">
          <div className="flex w-72 flex-col gap-3 rounded-lg border p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-20 w-full rounded-md" />
            <Skeleton className="h-8 w-24" />
          </div>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Toast">
        <DemoRow label="Types (mount Toaster once)">
          <ToastDemo />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Dialog">
        <DemoRow label="Default with footer">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>Update your public name and email.</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-2">
                <Label htmlFor="dialog-name">Name</Label>
                <Input id="dialog-name" defaultValue="Ada Lovelace" />
              </div>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                <DialogClose render={<Button />}>Save changes</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DemoRow>
        <DemoRow label="Wide, no close button">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Wide dialog</DialogTrigger>
            <DialogContent className="sm:max-w-2xl" showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>Large dialog</DialogTitle>
                <DialogDescription>This dialog has no X button. Close it from the footer.</DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">Content width is set with className on DialogContent.</p>
              <DialogFooter>
                <DialogClose render={<Button />}>Done</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="AlertDialog">
        <DemoRow label="Destructive confirmation">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>Delete account</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this account?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. All data will be removed permanently.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel render={<Button variant="outline" />}>Cancel</AlertDialogCancel>
                <AlertDialogAction render={<Button variant="destructive" />}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Sheet">
        <DemoRow label="Sides">
          {(["top", "right", "bottom", "left"] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger render={<Button variant="outline" />}>From {side}</SheetTrigger>
              <SheetContent side={side} showCloseButton={side !== "top"}>
                <SheetHeader>
                  <SheetTitle>Sheet from {side}</SheetTitle>
                  <SheetDescription>Side is set with the side prop.</SheetDescription>
                </SheetHeader>
                <p className="px-4 text-sm text-muted-foreground">Sheet body content.</p>
              </SheetContent>
            </Sheet>
          ))}
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Drawer">
        <DemoRow label="Bottom with handle, and left">
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Filters</DrawerTitle>
                <DrawerDescription>Refine the product list, then swipe down to close.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
          <Drawer swipeDirection="left">
            <DrawerTrigger render={<Button variant="outline" />}>Left drawer</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Menu</DrawerTitle>
                <DrawerDescription>Swipe left to close this drawer.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Popover">
        <DemoRow label="Default and custom width">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Dimensions</PopoverTitle>
                <PopoverDescription>Set the width and height of the canvas.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Right side</PopoverTrigger>
            <PopoverContent side="right" align="start" className="w-80">
              <PopoverHeader>
                <PopoverTitle>Placed on the right</PopoverTitle>
                <PopoverDescription>side and align come from the positioner props.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="HoverCard">
        <DemoRow label="Hover the handle">
          <HoverCard>
            <HoverCardTrigger href="#feedback" className="font-medium underline underline-offset-4">
              @ada
            </HoverCardTrigger>
            <HoverCardContent className="w-64">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">Ada Lovelace</p>
                  <p className="text-xs text-muted-foreground">First computer programmer</p>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Tooltip">
        <DemoRow label="Sides">
          <TooltipProvider delay={0}>
            {(["top", "right", "bottom", "left"] as const).map((side) => (
              <Tooltip key={side}>
                <TooltipTrigger render={<Button variant="outline" size="sm" />}>
                  {side}
                </TooltipTrigger>
                <TooltipContent side={side}>Tooltip on the {side}</TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </DemoRow>
      </ComponentBlock>
    </Section>
  )
}
