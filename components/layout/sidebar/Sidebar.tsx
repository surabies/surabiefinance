import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"
import SidebarContent, {
  MenuItem,
  ChildItem,
  PUBLIC_PERMISSION,
} from "./sidebaritems"
import SimpleBar from "simplebar-react"
import { Icon } from "@iconify/react"
import FullLogo from "../shared/logo/FullLogo"
import { Button } from "@/components/ui/button"
import {
  AMLogo,
  AMMenu,
  AMMenuItem,
  AMSidebar,
  AMSubmenu,
} from "tailwind-sidebar"
import "tailwind-sidebar/styles.css"

interface SidebarItemType {
  heading?: string
  id?: number | string
  name?: string
  title?: string
  icon?: string
  url?: string
  children?: SidebarItemType[]
  disabled?: boolean
  isPro?: boolean
  permission?: string
}

// -----------------------------------------------------------------------------
// RBAC — filter menu berdasarkan permission user
// -----------------------------------------------------------------------------
// TODO: ganti dengan permission asli dari session/auth, hasil query:
//   User -> UserRole -> RolePermission -> Permission
// Contoh nanti: const { permissions } = useSession()
function useUserPermissions(): string[] {
  // sementara: dev mode, semua akses lolos
  return ["*"]
}

function hasPermission(userPermissions: string[], permission?: string) {
  if (!permission) return true // item tanpa permission dianggap publik
  if (userPermissions.includes("*")) return true
  if (permission === PUBLIC_PERMISSION) return true
  return userPermissions.includes(permission)
}

/**
 * Filter rekursif untuk section & child menu. Section (heading) hanya
 * ditampilkan kalau minimal ada 1 child yang lolos. Submenu dengan children
 * hanya ditampilkan kalau minimal ada 1 sub-item yang lolos.
 */
function filterItems<T extends ChildItem>(
  items: T[],
  userPermissions: string[]
): T[] {
  return items
    .map((item) => {
      if (item.children?.length) {
        const allowedChildren = filterItems(item.children, userPermissions)
        if (allowedChildren.length === 0) return null
        return { ...item, children: allowedChildren }
      }
      return hasPermission(userPermissions, item.permission) ? item : null
    })
    .filter((item): item is T => item !== null)
}

function filterSidebarContent(
  sections: MenuItem[],
  userPermissions: string[]
): MenuItem[] {
  return sections
    .map((section) => {
      const allowedChildren = filterItems(
        section.children || [],
        userPermissions
      )
      if (allowedChildren.length === 0) return null
      return { ...section, children: allowedChildren }
    })
    .filter((section): section is MenuItem => section !== null)
}

const renderSidebarItems = (
  items: SidebarItemType[],
  currentPath: string,
  onClose?: () => void,
  isSubItem: boolean = false
) => {
  return items.map((item, index) => {
    const isSelected = currentPath === item?.url
    const IconComp = item.icon || null

    const iconElement = IconComp ? (
      <Icon icon={IconComp} height={21} width={21} />
    ) : (
      <Icon icon={"ri:checkbox-blank-circle-line"} height={9} width={9} />
    )

    // Heading
    if (item.heading) {
      return (
        <div className="mb-1" key={item.heading}>
          <AMMenu
            subHeading={item.heading}
            ClassName="hide-menu leading-21 text-sidebar-foreground dark:text-sidebar-foreground font-bold uppercase text-xs"
          />
        </div>
      )
    }

    // Submenu
    if (item.children?.length) {
      return (
        <AMSubmenu
          key={item.id}
          icon={iconElement}
          title={item.name}
          ClassName="mt-0.5 text-sidebar-foreground dark:text-sidebar-foreground"
        >
          {renderSidebarItems(item.children, currentPath, onClose, true)}
        </AMSubmenu>
      )
    }

    // Regular menu item
    const linkTarget = item.url?.startsWith("https") ? "_blank" : "_self"

    const itemClassNames = isSubItem
      ? `mt-0.5 text-sidebar-foreground dark:text-sidebar-foreground !hover:bg-transparent ${
          isSelected ? "!bg-transparent !text-primary" : ""
        } !px-1.5`
      : `mt-0.5 text-sidebar-foreground dark:text-sidebar-foreground`

    return (
      <div onClick={onClose} key={index}>
        <AMMenuItem
          key={item.id}
          icon={iconElement}
          isSelected={isSelected}
          link={item.url || undefined}
          target={linkTarget}
          badge={!!item.isPro}
          badgeColor="bg-lightsecondary"
          badgeTextColor="text-secondary"
          disabled={item.disabled}
          badgeContent={item.isPro ? "Pro" : undefined}
          component={Link}
          className={`${itemClassNames}`}
        >
          <span className="flex-1 truncate">{item.title || item.name}</span>
        </AMMenuItem>
      </div>
    )
  })
}

const SidebarLayout = ({ onClose }: { onClose?: () => void }) => {
  const pathname = usePathname()
  const { theme } = useTheme()
  const userPermissions = useUserPermissions()

  // Only allow "light" or "dark" for AMSidebar
  const sidebarMode = theme === "light" || theme === "dark" ? theme : undefined

  const allowedSidebarContent = filterSidebarContent(
    SidebarContent,
    userPermissions
  )

  return (
    <AMSidebar
      collapsible="none"
      animation={true}
      showProfile={false}
      width={"270px"}
      showTrigger={false}
      mode={sidebarMode}
      className="fixed top-0 left-0 z-10 h-screen border border-border bg-sidebar dark:bg-sidebar"
    >
      {/* Logo */}
      <div className="brand-logo flex items-center overflow-hidden px-6">
        <AMLogo component={Link} href="/" img="">
          <FullLogo />
        </AMLogo>
      </div>

      {/* Sidebar items */}

      <SimpleBar className="h-[calc(100vh-100px)]">
        <div className="px-6">
          {allowedSidebarContent.map((section, index) => (
            <div key={index}>
              {renderSidebarItems(
                [
                  ...(section.heading ? [{ heading: section.heading }] : []),
                  ...(section.children || []),
                ],
                pathname,
                onClose
              )}
            </div>
          ))}

          {/* Promo Section */}
          <div className="mt-9 overflow-hidden">
            <div className="bg-lightprimary flex w-full rounded-lg p-6">
              <div className="w-full lg:w-1/2">
                <h5 className="text-base text-sidebar-foreground">
                  Haven't Account?
                </h5>
                <Button className="mt-2 text-[13px] whitespace-nowrap">
                  Get Pro
                </Button>
              </div>
              <div className="-mt-4 ml-[26px] w-full shrink-0 scale-[1.2] lg:w-1/2">
                <Image
                  src={"/images/backgrounds/rocket.png"}
                  alt="rocket"
                  width={100}
                  height={100}
                />
              </div>
            </div>
          </div>
        </div>
      </SimpleBar>
    </AMSidebar>
  )
}

export default SidebarLayout
