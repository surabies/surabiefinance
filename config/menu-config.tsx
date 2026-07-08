import {
  LayoutDashboardIcon,
  BookOpenIcon,
  WalletIcon,
  BoxesIcon,
  TagIcon,
  CoinsIcon,
  UsersIcon,
  ShieldIcon,
  KeyRoundIcon,
  SettingsIcon,
  LifeBuoyIcon,
  SendIcon,
} from "lucide-react"

/**
 * Setiap item menu punya `permission`, formatnya sama dengan
 * Permission.name di schema ("resource:action").
 * Nanti tinggal di-filter pakai daftar permission milik user:
 *
 *   const menu = navMain.filter(item => hasPermission(item.permission))
 */

export interface NavSubItem {
  title: string
  url: string
  permission: string
}

export interface NavItem {
  title: string
  url: string
  icon: React.ReactNode
  permission: string
  isActive?: boolean
  items?: NavSubItem[]
}

export interface NavSecondaryItem {
  title: string
  url: string
  icon: React.ReactNode
  permission: string
}

// -----------------------------------------------------------------------------
// Menu Utama — dikelompokkan per modul sesuai schema
// -----------------------------------------------------------------------------

export const navMain: NavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: <LayoutDashboardIcon />,
    permission: "dashboard:view",
    isActive: true,
  },
  {
    title: "Akuntansi",
    url: "#",
    icon: <BookOpenIcon />,
    permission: "accounting:view",
    items: [
      {
        title: "Chart of Accounts",
        url: "/accounting/accounts",
        permission: "account:view",
      },
      {
        title: "Jurnal Entry",
        url: "/accounting/journal-entries",
        permission: "journal:view",
      },
      {
        title: "Posting Jurnal",
        url: "/accounting/journal-entries/post",
        permission: "journal:post",
      },
    ],
  },
  {
    title: "Inventori",
    url: "#",
    icon: <BoxesIcon />,
    permission: "inventory:view",
    items: [
      {
        title: "Item / Produk",
        url: "/inventory/items",
        permission: "item:view",
      },
      {
        title: "Kategori",
        url: "/inventory/categories",
        permission: "category:view",
      },
    ],
  },
  {
    title: "Mata Uang",
    url: "#",
    icon: <CoinsIcon />,
    permission: "currency:view",
    items: [
      {
        title: "Daftar Mata Uang",
        url: "/currencies",
        permission: "currency:view",
      },
      {
        title: "Kurs Tukar",
        url: "/currencies/exchange-rates",
        permission: "exchange-rate:view",
      },
    ],
  },
  {
    title: "Laporan",
    url: "#",
    icon: <WalletIcon />,
    permission: "report:view",
    items: [
      {
        title: "Buku Besar",
        url: "/reports/general-ledger",
        permission: "report:general-ledger",
      },
      {
        title: "Neraca",
        url: "/reports/balance-sheet",
        permission: "report:balance-sheet",
      },
      {
        title: "Laba Rugi",
        url: "/reports/income-statement",
        permission: "report:income-statement",
      },
    ],
  },
  {
    title: "Manajemen Akses",
    url: "#",
    icon: <ShieldIcon />,
    permission: "rbac:view",
    items: [
      { title: "Pengguna", url: "/access/users", permission: "user:view" },
      { title: "Role", url: "/access/roles", permission: "role:view" },
      {
        title: "Permission",
        url: "/access/permissions",
        permission: "permission:view",
      },
    ],
  },
  {
    title: "Pengaturan",
    url: "#",
    icon: <SettingsIcon />,
    permission: "settings:view",
    items: [
      {
        title: "Umum",
        url: "/settings/general",
        permission: "settings:general",
      },
    ],
  },
]

// -----------------------------------------------------------------------------
// Menu Sekunder (footer-ish links)
// -----------------------------------------------------------------------------

export const navSecondary: NavSecondaryItem[] = [
  {
    title: "Bantuan",
    url: "/support",
    icon: <LifeBuoyIcon />,
    permission: "public:view",
  },
  {
    title: "Feedback",
    url: "/feedback",
    icon: <SendIcon />,
    permission: "public:view",
  },
]
