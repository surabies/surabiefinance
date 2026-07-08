"use client"
import { format } from "date-fns"
import { GoDot } from "react-icons/go"
import { Icon } from "@iconify/react"
import CardBox from "../../shared/CardBox"
import Link from "next/link"
import Image from "next/image"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"

import { BlogPostType } from "@/types/blog"

interface Btype {
  post: BlogPostType
  index?: number
}

const BlogCard = ({ post }: Btype) => {
  // Destructure with default values for optional fields
  const {
    coverImg = "",
    title = "",
    view = 0,
    comments = [],
    category = "",
    author,
    createdAt = new Date(),
  } = post

  // Generate link slug safely
  const linkTo = title
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "")

  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-4">
      <CardBox className="group card-hover overflow-hidden p-0">
        <div className="relative">
          <Link href={`/apps/blog/detail/${linkTo}`}>
            <div className="h-[240px] overflow-hidden">
              {coverImg ? (
                <Image
                  src={coverImg}
                  alt={title || "blog image"}
                  height={240}
                  width={500}
                  className="w-full"
                />
              ) : (
                <div className="h-[240px] w-full bg-gray-200" /> // fallback if no image
              )}
            </div>
            <Badge className="absolute end-6 bottom-8 rounded-md bg-white text-black">
              2 min Read
            </Badge>
          </Link>

          <div className="-mt-6 flex items-center justify-between px-6">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Avatar className="h-10 w-10 cursor-pointer">
                    {author?.avatar ? (
                      <AvatarImage
                        src={author.avatar}
                        alt={author.name || "?"}
                      />
                    ) : null}
                    <AvatarFallback>
                      {author?.name ? author.name[0] : "?"}
                    </AvatarFallback>
                  </Avatar>
                </TooltipTrigger>
                <TooltipContent>
                  {author?.name || "Unknown author"}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="px-6 pb-6">
          {category && (
            <Badge variant="gray" className="mt-3 rounded-md">
              {category}
            </Badge>
          )}

          <h5 className="py-6 text-xl group-hover:text-primary">
            <Link href={`/apps/blog/detail/${linkTo}`} className="line-clamp-2">
              {title}
            </Link>
          </h5>

          <div className="flex gap-3">
            <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
              <Icon icon="tabler:eye" height="18" className="text-foreground" />{" "}
              {view}
            </div>
            <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
              <Icon
                icon="tabler:message-2"
                height="18"
                className="text-foreground"
              />{" "}
              {comments.length}
            </div>
            <div className="ms-auto flex items-center gap-2 text-[15px] text-muted-foreground">
              <GoDot size="16" className="text-foreground" />
              <small>{format(new Date(createdAt), "E, MMM d")}</small>
            </div>
          </div>
        </div>
      </CardBox>
    </div>
  )
}

export default BlogCard
