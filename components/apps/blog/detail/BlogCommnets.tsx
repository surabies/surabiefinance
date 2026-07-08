"use client"
import { useState } from "react"
import { Icon } from "@iconify/react"
import { BlogType } from "@/types/blog"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { format } from "date-fns"

interface BlogCommentProps {
  comment: BlogType
}

const BlogComment = ({ comment }: BlogCommentProps) => {
  const [showReply, setShowReply] = useState(false)

  const name = comment.profile?.name || "?"
  const avatar = comment.profile?.avatar || ""
  const time = comment.time ? format(new Date(comment.time), "E, MMM d") : ""

  return (
    <>
      <div className="mt-5 rounded-md bg-muted p-5">
        <div className="flex items-center gap-3">
          <Avatar>
            {avatar ? <AvatarImage src={avatar} alt={name} /> : null}
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <h6 className="text-base">{name}</h6>
          <span className="bg-dark block h-2 w-2 rounded-full opacity-40 dark:bg-white"></span>
          <p>{time}</p>
        </div>

        <div className="py-4">
          <p className="text-ld">{comment.comment || ""}</p>
        </div>

        <div className="relative w-fit">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Button
                  className="flex items-center"
                  onClick={() => setShowReply(!showReply)}
                >
                  <Icon
                    icon="tabler:arrow-back-up"
                    height="18"
                    className="!shrink-0 !text-white"
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Reply</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Replies */}
      {comment.replies?.map((reply, index) => {
        const replyName = reply.profile?.name || "?"
        const replyAvatar = reply.profile?.avatar || ""
        const replyTime = reply.time
          ? format(new Date(reply.time), "E, MMM d")
          : ""

        return (
          <div className="ps-8" key={`${reply.id || reply.comment}-${index}`}>
            <div className="mt-5 rounded-md bg-muted p-5">
              <div className="flex items-center gap-3">
                <Avatar>
                  {replyAvatar ? (
                    <AvatarImage src={replyAvatar} alt={replyName} />
                  ) : null}
                  <AvatarFallback>{replyName[0]}</AvatarFallback>
                </Avatar>
                <h6 className="text-base">{replyName}</h6>
                <span className="bg-dark block h-2 w-2 rounded-full opacity-40 dark:bg-white"></span>
                <p>{replyTime}</p>
              </div>
              <div className="py-4">
                <p className="text-ld">{reply.comment || ""}</p>
              </div>
            </div>
          </div>
        )
      })}

      {/* Reply input */}
      {showReply && (
        <div className="px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10">
              <Avatar>
                {avatar ? <AvatarImage src={avatar} alt={name} /> : null}
                <AvatarFallback>{name[0]}</AvatarFallback>
              </Avatar>
            </div>
            <Input
              className="form-control w-fit md:w-full"
              placeholder="Reply"
            />
            <Button>Reply</Button>
          </div>
        </div>
      )}
    </>
  )
}

export default BlogComment
