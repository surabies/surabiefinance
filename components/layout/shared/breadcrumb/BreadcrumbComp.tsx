"use client"

import CardBox from "@/components/shared/CardBox"
import Image from "next/image"
import Link from "next/link"

interface BreadcrumbItem {
  title: string
  to?: string
}

interface BreadCrumbType {
  title: string
  items?: BreadcrumbItem[]
}

const BreadcrumbComp = ({ items = [], title }: BreadCrumbType) => {
  return (
    <CardBox className="bg-lightsecondary relative mb-6 overflow-hidden rounded-md border-none py-4 shadow-none">
      <div className="grid grid-cols-12 items-center gap-6">
        <div className="col-span-10">
          <h4 className="mb-3 text-xl font-semibold">{title}</h4>

          <ol
            className="flex items-center whitespace-nowrap"
            aria-label="Breadcrumb"
          >
            {items.map((item, index) => {
              const isLast = index === items.length - 1

              return (
                <li key={index} className="flex items-center">
                  {item.to && !isLast ? (
                    <Link
                      href={item.to}
                      className="text-sm leading-none text-muted-foreground opacity-80 hover:underline"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <span
                      className="text-sm leading-none text-muted-foreground"
                      aria-current={isLast ? "page" : undefined}
                    >
                      {item.title}
                    </span>
                  )}

                  {!isLast && (
                    <span className="mx-2.5 h-1 w-1 rounded-full bg-muted-foreground" />
                  )}
                </li>
              )
            })}
          </ol>
        </div>

        <div className="col-span-2 -mb-7 flex max-h-[120px] max-w-[140px] justify-center">
          <div className="absolute right-7 bottom-0 hidden sm:block">
            <Image
              src="/images/dashboard/customer-support-img.png"
              alt="support-img"
              width={145}
              height={95}
            />
          </div>
        </div>
      </div>
    </CardBox>
  )
}

export default BreadcrumbComp
