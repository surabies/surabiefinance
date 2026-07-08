"use client"

import { Icon } from "@iconify/react"
import Link from "next/link"
import * as MessagesData from "./data"
import SimpleBar from "simplebar-react"
import "simplebar-react/dist/simplebar.min.css"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const Notifications = () => {
  return (
    <div className="group/menu relative px-15">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <div className="relative">
            <span className="hover:after:bg-lightprimary dark:hover:after:bg-lightprimary group-hover/menu:after:bg-lightprimary relative flex cursor-pointer items-center justify-center rounded-full text-foreground group-hover/menu:text-primary after:absolute after:-top-1/2 after:h-10 after:w-10 after:rounded-full hover:text-primary dark:text-muted-foreground dark:hover:text-primary">
              <Icon icon="tabler:bell-ringing" height={20} />
            </span>
            <span className="absolute -end-[6px] -top-[5px] flex h-2 w-2 items-center justify-center rounded-full bg-primary text-[10px]"></span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-screen rounded-sm border border-border py-6 sm:w-[300px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6">
            <h3 className="mb-0 text-lg font-semibold">Notification</h3>
            <Badge color={"primary"}>5 new</Badge>
          </div>
          {/* Scrollable content */}
          <SimpleBar className="mt-3 max-h-80">
            {MessagesData.Notifications.map((item, index) => (
              <DropdownMenuItem
                className="bg-hover group/link flex w-full items-center justify-between px-6 py-3"
                key={index}
              >
                <Link href="#">
                  <div className="flex items-center">
                    <span className="relative flex-shrink-0">
                      <img
                        src={item.avatar}
                        width={45}
                        height={45}
                        alt="tailwindadmin"
                        className="rounded-full"
                      />
                    </span>
                    <div className="ps-4">
                      <h5 className="mb-1 text-sm group-hover/link:text-primary">
                        {item.title}
                      </h5>
                      <span className="block truncate text-xs text-muted-foreground">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                </Link>
              </DropdownMenuItem>
            ))}
          </SimpleBar>
          <div className="px-6 pt-5">
            <Button variant={"outline"} className="w-full">
              See All Notifications
            </Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default Notifications
