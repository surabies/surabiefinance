"use client"

import React, { useMemo, useState } from "react"
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  CellContext,
} from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { ColumnDef, SortingState } from "@tanstack/react-table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Icon } from "@iconify/react/dist/iconify.js"
import {
  ArrowUp,
  ArrowDown,
  ChevronsUpDown,
  Trash2,
  Pencil,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import CardBox from "../../shared/CardBox"

const badgeColors = [
  "bg-blue-100 text-blue-700",
  "bg-green-100 text-green-700",
  "bg-yellow-100 text-yellow-700",
  "bg-purple-100 text-purple-700",
  "bg-pink-100 text-pink-700",
  "bg-indigo-100 text-indigo-700",
  "bg-teal-100 text-teal-700",
  "bg-orange-100 text-orange-700",
]

export function getColorForValue(value: string) {
  const index =
    Math.abs(
      value.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
    ) % badgeColors.length
  return badgeColors[index]
}

export function toTitleCase(str: string) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

interface DynamicTableProps<T> {
  data?: T[]
}

const DataTable = <T extends Record<string, unknown>>({
  data = [],
}: DynamicTableProps<T>) => {
  const [globalFilter, setGlobalFilter] = useState("")
  const [sorting, setSorting] = useState<SortingState>([])

  const renderValue = (val: unknown): React.ReactNode => {
    if (val === null || val === undefined) return "-"
    if (typeof val === "object") return JSON.stringify(val)
    return String(val)
  }

  const paginationOptions = useMemo(() => {
    const sizes = [5, 10, 20, 50]
    return sizes.filter((size) => size <= data.length)
  }, [data.length])

  const columns = useMemo<ColumnDef<T, unknown>[]>(() => {
    if (!data.length) return []

    const keys = Object.keys(data[0]).filter((key) => {
      const val = data[0][key]
      return !Array.isArray(val)
    })

    const baseColumns = keys.map((col) => ({
      accessorKey: col as keyof T & string,
      header: toTitleCase(col.replace(/([A-Z])/g, " $1").trim()),
      cell: (info: CellContext<T, unknown>) => {
        const value = info.getValue()

        if (
          [
            "status",
            "availability",
            "gender",
            "category",
            "genre",
            "position",
          ].some((key) => col.toLowerCase().includes(key))
        ) {
          const cls = getColorForValue(String(value))

          return (
            <Badge
              className={`rounded-full px-2 py-1 text-xs font-medium whitespace-nowrap ${cls}`}
            >
              {renderValue(value)}
            </Badge>
          )
        }

        if (col.toLowerCase().includes("rating")) {
          const ratingValue = Number(value) || 0
          const maxRating = 5
          const fullStars = Math.floor(ratingValue)
          const halfStar = ratingValue % 1 >= 0.5
          const emptyStars = maxRating - fullStars - (halfStar ? 1 : 0)

          return (
            <div className="flex items-center gap-0.5">
              {[...Array(fullStars)].map((_, i) => (
                <Icon
                  key={`full-${i}`}
                  icon="mdi:star"
                  className="h-6 w-6 shrink-0 text-[#f3d55b]"
                />
              ))}
              {halfStar && (
                <Icon
                  icon="mdi:star-half-full"
                  className="h-6 w-6 shrink-0 text-[#f3d55b]"
                />
              )}
              {[...Array(emptyStars)].map((_, i) => (
                <Icon
                  key={`empty-${i}`}
                  icon="mdi:star-outline"
                  className="h-6 w-6 shrink-0 text-[#f3d55b]"
                />
              ))}
            </div>
          )
        }

        if (typeof value === "boolean") {
          return value ? (
            <Badge className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
              Inactive
            </Badge>
          ) : (
            <Badge className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
              Active
            </Badge>
          )
        }

        if (col.toLowerCase().includes("id")) {
          return (
            <span className="max-w-50 truncate font-medium whitespace-nowrap text-gray-900 dark:text-white">
              {renderValue(value)}
            </span>
          )
        }

        if (typeof value === "object" && value !== null) {
          const typedValue = value as Record<string, unknown>
          const {
            image,
            imageUrl,
            thumbnailUrl,
            thumbnail,
            image_url,
            avatar,
            qrCode,
            profileImage,
            icon,
            ...rest
          } = typedValue
          const keys = Object.keys(rest)

          return (
            <div className="flex items-center gap-2">
              {image ||
              imageUrl ||
              thumbnailUrl ||
              thumbnail ||
              image_url ||
              avatar ||
              qrCode ||
              profileImage ||
              icon ? (
                <img
                  src={
                    (image as string) ??
                    (imageUrl as string) ??
                    (thumbnailUrl as string) ??
                    (thumbnail as string) ??
                    (image_url as string) ??
                    (avatar as string) ??
                    (qrCode as string) ??
                    (profileImage as string) ??
                    (icon as string)
                  }
                  width={36}
                  height={36}
                  className="rounded-full"
                />
              ) : (
                <Badge className="flex size-10 shrink-0 items-center justify-center rounded-full">
                  {keys[0]
                    ? (String(rest[keys[0]])[0]?.toUpperCase() ?? "?")
                    : "?"}
                </Badge>
              )}
              <div className="flex flex-col">
                {keys.map((k) => {
                  const val = rest[k]
                  let displayValue

                  const isTimestamp = (v: unknown) => {
                    if (typeof v !== "string") return false
                    return /^\d{4}-\d{2}-\d{2}(T.*)?$/.test(v)
                  }
                  if (isTimestamp(val)) return null

                  if (typeof val === "object" && val !== null) {
                    if (
                      typeof val === "object" &&
                      val !== null &&
                      "lat" in val &&
                      "lng" in val
                    ) {
                      const geo = val as { lat: unknown; lng: unknown }
                      displayValue = `${String(geo.lat)}, ${String(geo.lng)}`
                    } else {
                      displayValue = JSON.stringify(val)
                    }
                  } else {
                    displayValue =
                      val !== null && val !== undefined ? String(val) : "-"
                  }

                  return (
                    <span
                      key={k}
                      className={
                        k === "name"
                          ? "max-w-50 truncate pe-6 font-semibold whitespace-nowrap text-gray-900 dark:text-white"
                          : "max-w-50 truncate pe-6 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400"
                      }
                    >
                      {renderValue(displayValue)}
                    </span>
                  )
                })}
              </div>
            </div>
          )
        }

        if (typeof value === "string") {
          if (
            value?.includes("png") ||
            value?.includes("jpg") ||
            value?.includes("jpeg") ||
            value?.includes("svg") ||
            col.toLowerCase().includes("thumbnail") ||
            col.toLowerCase().includes("image")
          ) {
            return <img src={value} className="size-10 rounded-md" />
          }
        }

        if (
          ["user", "product", "fullname", "name", "author"].some((key) =>
            col.toLowerCase().includes(key)
          )
        ) {
          const cls = getColorForValue(String(value))
          return (
            <div className="flex items-center gap-2">
              <Badge
                className={`flex size-10 shrink-0 items-center justify-center rounded-full ${cls}`}
              >
                {value ? String(value)[0]?.toUpperCase() : "?"}
              </Badge>
              <span className="max-w-50 truncate font-semibold whitespace-nowrap text-gray-900 dark:text-white">
                {renderValue(value)}
              </span>
            </div>
          )
        }

        return (
          <span className="block max-w-50 truncate font-medium text-gray-900 dark:text-white">
            {renderValue(value)}
          </span>
        )
      },
      enableSorting: true,
      enableGlobalFilter: true,
    }))

    const actionColumn: ColumnDef<T, unknown> = {
      id: "action",
      header: "Action",
      enableSorting: false,
      cell: ({ row }) => {
        return (
          <div className="flex items-center gap-2">
            <Button
              size={"icon"}
              variant={"ghost"}
              className="size-8 rounded-full bg-primary/10 text-primary hover:bg-primary/20"
            >
              <Pencil className="size-5" />
            </Button>

            <Button
              size={"icon"}
              variant={"ghost"}
              className="size-8 rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20"
            >
              <Trash2 className="size-5" />
            </Button>
          </div>
        )
      },
    }

    return [...baseColumns, actionColumn]
  }, [data])

  // React Table Setup
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: paginationOptions[0] || 5 } },
  })

  // CSV Download
  const handleDownload = () => {
    if (!data.length) return

    const headers = columns.map((col) => String(col.header))
    const rows = data.map((item) =>
      columns.map((col) => {
        const column = col as unknown as { accessorKey?: string }
        const accessorKey = column.accessorKey
        const value = accessorKey ? item[accessorKey] : ""
        if (Array.isArray(value)) return `"[array]"`
        return `"${String(value ?? "").replace(/"/g, '""')}"`
      })
    )

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", "table-data.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <CardBox>
      <div>
        {data?.length === 0 ? (
          <p className="py-8 text-center text-gray-500">No data available.</p>
        ) : (
          <>
            {/* Search + Download */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-0 pb-4">
              <h3 className="mb-2 text-xl font-semibold">
                Employee Data Table
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  type="text"
                  className="max-w-96 min-w-full placeholder:text-gray-400 lg:min-w-96 dark:placeholder:text-white/20"
                  value={globalFilter ?? ""}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  placeholder="Search your relevant items..."
                />
                <Button
                  onClick={handleDownload}
                  className="rounded-md p-2 px-4"
                >
                  <Icon
                    icon="material-symbols:download-rounded"
                    width={24}
                    height={24}
                  />
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="border-ld overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id} className="">
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          className="min-w-42 cursor-pointer px-0 select-none"
                        >
                          {header.isPlaceholder ? null : (
                            <Button
                              className="flex items-center gap-1 bg-transparent px-4 font-semibold text-foreground hover:bg-transparent"
                              onClick={header.column.getToggleSortingHandler()}
                            >
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                              {{
                                asc: <ArrowUp className="inline h-4 w-4" />,
                                desc: <ArrowDown className="inline h-4 w-4" />,
                              }[header.column.getIsSorted() as string] ??
                                (header.column.id !== "action" ? (
                                  <ChevronsUpDown className="inline h-2 w-2" />
                                ) : null)}
                            </Button>
                          )}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>

                <TableBody>
                  {table.getRowModel().rows.length > 0 ? (
                    table.getRowModel().rows.map((row) => (
                      <TableRow
                        key={row.id}
                        className="transition-colors hover:bg-primary/10"
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell
                            key={cell.id}
                            className="text-gray-700 dark:text-white/70"
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length}
                        className="p-6 text-center font-medium text-gray-500 dark:text-white/70"
                      >
                        No results found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination Controls */}
            <div className="flex flex-col items-center justify-between gap-4 border-t border-border p-4 sm:flex-row dark:border-white/10">
              <div className="flex gap-2">
                <Button
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  variant={"secondary"}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  Next
                </Button>
              </div>

              <div className="text-forest-black text-base font-medium dark:text-white/90">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
              </div>

              <div className="flex items-center gap-2">
                <Label
                  htmlFor="pageSize"
                  className="text-forest-black mr-0 min-w-32 text-base font-medium whitespace-nowrap dark:text-white/90"
                >
                  Rows per page:
                </Label>
                <Select
                  value={String(table.getState().pagination.pageSize)}
                  onValueChange={(value) => table.setPageSize(Number(value))}
                >
                  <SelectTrigger className="w-18! cursor-pointer">
                    <SelectValue placeholder="Page size" />
                  </SelectTrigger>
                  <SelectContent>
                    {paginationOptions.map((size) => (
                      <SelectItem key={size} value={String(size)}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </>
        )}
      </div>
    </CardBox>
  )
}

export default DataTable
