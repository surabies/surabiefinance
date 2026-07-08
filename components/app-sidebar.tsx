"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import { navMain, navSecondary } from "@/config/menu-config"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { TerminalIcon } from "lucide-react"

// TODO: ganti dengan data user & permission asli dari session/auth (RBAC)
const currentUser = {
  name: "shadcn",
  email: "m@example.com",
  avatar: "/avatars/shadcn.jpg",
}

// TODO: ambil dari relasi User -> UserRole -> RolePermission -> Permission
const userPermissions: string[] = ["*"] // "*" = sementara semua akses (dev mode)

function hasPermission(permission: string) {
  if (userPermissions.includes("*")) return true
  return userPermissions.includes(permission)
}

/**
 * Filter menu utama berdasarkan permission user.
 * - Item tanpa sub-menu: langsung dicek permission-nya.
 * - Item dengan sub-menu: sub-item difilter dulu, parent hanya
 *   ditampilkan kalau minimal ada 1 sub-item yang lolos (atau
 *   permission parent sendiri lolos untuk item tanpa sub-menu).
 */
function filterNavMain(items: typeof navMain) {
  return items
    .map((item) => {
      if (!item.items?.length) {
        return hasPermission(item.permission) ? item : null
      }
      const allowedSubItems = item.items.filter((sub) =>
        hasPermission(sub.permission)
      )
      if (allowedSubItems.length === 0) return null
      return { ...item, items: allowedSubItems }
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
}

function filterNavSecondary(items: typeof navSecondary) {
  return items.filter((item) => hasPermission(item.permission))
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const filteredNavMain = filterNavMain(navMain)
  const filteredNavSecondary = filterNavSecondary(navSecondary)

  return (
    <Sidebar
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<a href="#" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <TerminalIcon className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Acme Inc</span>
                <span className="truncate text-xs">Enterprise</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={filteredNavMain} />
        <NavSecondary items={filteredNavSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={currentUser} />
      </SidebarFooter>
    </Sidebar>
  )
}
