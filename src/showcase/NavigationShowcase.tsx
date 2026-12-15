/**
 * Navigation demos: Breadcrumb, Tabs, Pagination, Menubar,
 * NavigationMenu, DropdownMenu, ContextMenu, Command, and Sidebar
 * menu parts.
 *
 * The Sidebar demo shows menu parts inside SidebarProvider. The full
 * Sidebar shell renders fixed to the viewport edge, so it belongs in
 * an app layout, not inside this page flow.
 */
import { useState } from "react"
import {
  BellIcon,
  BookOpenIcon,
  ChevronRightIcon,
  CopyIcon,
  HomeIcon,
  InboxIcon,
  LayoutGridIcon,
  SettingsIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ComponentBlock, DemoRow, Section } from "./Section"

/** Controlled command dialog demo. Button opens, palette filters. */
function CommandDialogDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open command palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => setOpen(false)}>Create project</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Invite teammate</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

export function NavigationShowcase() {
  return (
    <Section
      id="navigation"
      title="Navigation and menus"
      description="Wayfinding, tabs, paging, and menu primitives. Menu content portals to the body when open."
    >
      <ComponentBlock title="Breadcrumb">
        <DemoRow label="Full trail">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#navigation">
                  <HomeIcon />
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <ChevronRightIcon />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink href="#navigation">Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Tabs">
        <DemoRow label="Default variant">
          <Tabs defaultValue="overview" className="w-96">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="pt-3 text-sm">Overview panel content.</TabsContent>
            <TabsContent value="activity" className="pt-3 text-sm">Activity panel content.</TabsContent>
            <TabsContent value="settings" className="pt-3 text-sm">Settings panel content.</TabsContent>
          </Tabs>
        </DemoRow>
        <DemoRow label="Line variant">
          <Tabs defaultValue="one" className="w-96">
            <TabsList variant="line">
              <TabsTrigger value="one">One</TabsTrigger>
              <TabsTrigger value="two">Two</TabsTrigger>
            </TabsList>
            <TabsContent value="one" className="pt-3 text-sm">First line panel.</TabsContent>
            <TabsContent value="two" className="pt-3 text-sm">Second line panel.</TabsContent>
          </Tabs>
        </DemoRow>
        <DemoRow label="Vertical">
          <Tabs defaultValue="profile" orientation="vertical" className="w-96">
            <TabsList className="w-36">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>
            <TabsContent value="profile" className="text-sm">Profile settings in a vertical tab.</TabsContent>
            <TabsContent value="billing" className="text-sm">Billing settings in a vertical tab.</TabsContent>
          </Tabs>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Pagination">
        <DemoRow label="With ellipsis">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#navigation" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#navigation">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#navigation" isActive>2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#navigation">9</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#navigation" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Menubar">
        <DemoRow label="File and Edit menus">
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarLabel>Document</MenubarLabel>
                <MenubarItem>
                  New file
                  <MenubarShortcut>⌘N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                  Open…
                  <MenubarShortcut>⌘O</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarCheckboxItem checked>Autosave</MenubarCheckboxItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarRadioGroup value="left">
                  <MenubarRadioItem value="left">Align left</MenubarRadioItem>
                  <MenubarRadioItem value="center">Align center</MenubarRadioItem>
                </MenubarRadioGroup>
                <MenubarSeparator />
                <MenubarItem disabled>Undo</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="NavigationMenu">
        <DemoRow label="Dropdown panel and plain link">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem value="components">
                <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-72 gap-1 p-1">
                    <li>
                      <NavigationMenuLink href="#actions" className="flex-row items-center gap-2">
                        <LayoutGridIcon />
                        <span>
                          <span className="font-medium">Actions</span>
                          <span className="block text-xs text-muted-foreground">Buttons and toggles</span>
                        </span>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink href="#forms" className="flex-row items-center gap-2">
                        <BookOpenIcon />
                        <span>
                          <span className="font-medium">Forms</span>
                          <span className="block text-xs text-muted-foreground">Inputs and fields</span>
                        </span>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#layout">Layout</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="DropdownMenu">
        <DemoRow label="Full menu">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>Open menu</DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <CopyIcon />
                  Copy link
                  <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <SettingsIcon />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={false}>Pin to top</DropdownMenuCheckboxItem>
              <DropdownMenuRadioGroup value="list">
                <DropdownMenuLabel>View</DropdownMenuLabel>
                <DropdownMenuRadioItem value="list">List</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="grid">Grid</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>By email</DropdownMenuItem>
                  <DropdownMenuItem>By link</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="ContextMenu">
        <DemoRow label="Right-click the box">
          <ContextMenu>
            <ContextMenuTrigger className="flex h-28 w-72 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
              Right-click here
            </ContextMenuTrigger>
            <ContextMenuContent className="w-48">
              <ContextMenuItem>Back</ContextMenuItem>
              <ContextMenuItem>Reload</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem>View source</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Command">
        <DemoRow label="Inline palette">
          <div className="h-56 w-80 overflow-hidden rounded-xl border">
            <Command>
              <CommandInput placeholder="Type a command…" />
              <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                <CommandGroup heading="Suggestions">
                  <CommandItem>
                    <InboxIcon />
                    Inbox
                  </CommandItem>
                  <CommandItem>
                    <SettingsIcon />
                    Settings
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </DemoRow>
        <DemoRow label="Dialog palette">
          <CommandDialogDemo />
        </DemoRow>
      </ComponentBlock>

      <ComponentBlock title="Sidebar (menu parts)">
        <DemoRow label="Menu button variants inside the provider">
          <SidebarProvider className="w-auto">
            <div className="w-72 rounded-lg border p-2">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <HomeIcon />
                    Dashboard
                  </SidebarMenuButton>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton variant="outline">
                    <InboxIcon />
                    Inbox
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton size="sm">
                    <BellIcon />
                    Small button
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton size="lg">
                    <SettingsIcon />
                    Large button
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </div>
          </SidebarProvider>
        </DemoRow>
        <p className="text-sm text-muted-foreground">
          The full Sidebar shell is fixed to the viewport edge. Use it in an app layout with SidebarProvider, Sidebar, and SidebarInset.
        </p>
      </ComponentBlock>
    </Section>
  )
}
