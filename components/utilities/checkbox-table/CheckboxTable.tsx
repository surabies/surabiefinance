"use client"

import { TbDotsVertical } from "react-icons/tb"
import Image from "next/image"
import CardBox from "@/components/shared/CardBox"
import { Icon } from "@iconify/react/dist/iconify.js"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { PerformersData } from "../table-data"
import { Checkbox } from "@/components/ui/checkbox"

function CheckboxTable() {
  const tableActionData = [
    {
      icon: "solar:add-circle-outline",
      listtitle: "Add",
    },
    {
      icon: "solar:pen-new-square-broken",
      listtitle: "Edit",
    },
    {
      icon: "solar:trash-bin-minimalistic-outline",
      listtitle: "Delete",
    },
  ]

  return (
    <CardBox>
      <h3 className="mb-2 text-xl font-semibold">Checkbox Table</h3>
      <div className="border-ld flex flex-col rounded-md border">
        <div className="-m-1.5 overflow-x-auto">
          <div className="inline-block min-w-full p-1.5 align-middle">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-sm font-semibold">#</TableHead>
                    <TableHead className="text-sm font-semibold">
                      Assigned
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Project
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Priority
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {PerformersData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="whitespace-nowrap">
                        <Checkbox />
                      </TableCell>

                      {/* Assigned */}
                      <TableCell className="min-w-[200px] ps-3">
                        <div className="flex items-center gap-3">
                          <Image
                            src={item.profileImg}
                            alt="profile"
                            width={40}
                            height={40}
                            className="h-10 w-10 rounded-full"
                          />
                          <div>
                            <h6 className="mb-1 text-sm font-semibold">
                              {item.username}
                            </h6>
                            <p className="text-xs font-medium text-muted-foreground">
                              {item.designation}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Project */}
                      <TableCell>
                        <p className="text-sm font-medium text-muted-foreground">
                          {item.project}
                        </p>
                      </TableCell>

                      {/* Priority */}
                      <TableCell>
                        <Badge
                          className={`justify-center rounded-full px-3 py-1 text-sm ${item.bgcolor}`}
                        >
                          {item.priority}
                        </Badge>
                      </TableCell>

                      {/* Actions Dropdown */}
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <span className="hover:bg-lightprimary flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:text-primary">
                              <TbDotsVertical size={22} />
                            </span>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            {tableActionData.map((action, idx) => (
                              <DropdownMenuItem
                                key={idx}
                                className="flex items-center gap-3"
                              >
                                <Icon icon={action.icon} height={18} />
                                <span>{action.listtitle}</span>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </CardBox>
  )
}

export default CheckboxTable
