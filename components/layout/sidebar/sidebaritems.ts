import { uniqueId } from "lodash"

export interface ChildItem {
  id?: number | string
  name?: string
  icon?: string
  children?: ChildItem[]
  item?: unknown
  url?: string
  color?: string
  disabled?: boolean
  subtitle?: string
  badge?: boolean
  badgeType?: string
  isPro?: boolean
  /** Format sama dengan Permission.name di schema: "resource:action" */
  permission?: string
}

export interface MenuItem {
  heading?: string
  name?: string
  icon?: string
  id?: number | string
  to?: string
  items?: MenuItem[]
  children?: ChildItem[]
  url?: string
  disabled?: boolean
  subtitle?: string
  badgeType?: string
  badge?: boolean
  isPro?: boolean
  /** Format sama dengan Permission.name di schema: "resource:action" */
  permission?: string
}

/**
 * Permission yang tidak butuh row di tabel Permission (selalu boleh diakses
 * siapa pun yang sudah login), dipakai untuk halaman umum seperti dashboard.
 */
export const PUBLIC_PERMISSION = "public:view"

// -----------------------------------------------------------------------------
// Menu ini mengikuti modul-modul yang ada di schema.prisma:
// RBAC (User, Role, Permission), Multi-Currency (Currency, ExchangeRate),
// Inventory (Category, Item), Accounting (Account, JournalEntry, JournalItem)
// -----------------------------------------------------------------------------

const SidebarContent: MenuItem[] = [
  {
    heading: "Home",
    children: [
      {
        name: "Dashboard",
        icon: "solar:widget-2-linear",
        id: uniqueId(),
        url: "/",
        permission: PUBLIC_PERMISSION,
      },
    ],
  },

  {
    heading: "Akuntansi",
    children: [
      {
        name: "Chart of Accounts",
        icon: "solar:list-check-linear",
        id: uniqueId(),
        url: "/accounting/accounts",
        permission: "account:view",
      },
      {
        name: "Jurnal Entry",
        icon: "solar:document-text-linear",
        id: uniqueId(),
        url: "/accounting/journal-entries",
        permission: "journal:view",
      },
      {
        name: "Posting Jurnal",
        icon: "solar:check-circle-linear",
        id: uniqueId(),
        url: "/accounting/journal-entries/post",
        permission: "journal:post",
      },
    ],
  },

  {
    heading: "Inventori",
    children: [
      {
        name: "Item / Produk",
        icon: "solar:box-linear",
        id: uniqueId(),
        url: "/inventory/items",
        permission: "item:view",
      },
      {
        name: "Kategori",
        icon: "solar:tag-linear",
        id: uniqueId(),
        url: "/inventory/categories",
        permission: "category:view",
      },
    ],
  },

  {
    heading: "Mata Uang",
    children: [
      {
        name: "Daftar Mata Uang",
        icon: "solar:dollar-linear",
        id: uniqueId(),
        url: "/currencies",
        permission: "currency:view",
      },
      {
        name: "Kurs Tukar",
        icon: "solar:course-up-linear",
        id: uniqueId(),
        url: "/currencies/exchange-rates",
        permission: "exchange-rate:view",
      },
    ],
  },

  {
    heading: "Laporan",
    children: [
      {
        name: "Buku Besar",
        icon: "solar:notebook-linear",
        id: uniqueId(),
        url: "/reports/general-ledger",
        permission: "report:general-ledger",
      },
      {
        name: "Neraca",
        icon: "solar:scale-linear",
        id: uniqueId(),
        url: "/reports/balance-sheet",
        permission: "report:balance-sheet",
      },
      {
        name: "Laba Rugi",
        icon: "solar:graph-up-linear",
        id: uniqueId(),
        url: "/reports/income-statement",
        permission: "report:income-statement",
      },
    ],
  },

  {
    heading: "Manajemen Akses",
    children: [
      {
        name: "Pengguna",
        icon: "solar:users-group-rounded-linear",
        id: uniqueId(),
        url: "/access/users",
        permission: "user:view",
      },
      {
        name: "Role",
        icon: "solar:shield-user-linear",
        id: uniqueId(),
        url: "/access/roles",
        permission: "role:view",
      },
      {
        name: "Permission",
        icon: "solar:key-linear",
        id: uniqueId(),
        url: "/access/permissions",
        permission: "permission:view",
      },
    ],
  },

  {
    heading: "Akun Saya",
    children: [
      {
        name: "User Profile",
        icon: "solar:user-circle-linear",
        id: uniqueId(),
        url: "/user-profile",
        permission: PUBLIC_PERMISSION,
      },
    ],
  },
]

export default SidebarContent
