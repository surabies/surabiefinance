"use client"
import React, { useEffect, useContext, useState } from "react"
import { usePathname } from "next/navigation"
import { FaQuoteLeft } from "react-icons/fa"
import { GoDot } from "react-icons/go"
import { Icon } from "@iconify/react"
import { format } from "date-fns"
import { uniqueId } from "lodash"
import CardBox from "@/components/shared/CardBox"
import Image from "next/image"
import BlogComment from "./BlogCommnets"
import { BlogContext, BlogContextProps } from "@/context/blog-context/index"
import { BlogType } from "@/types/blog"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface CommentType {
  id: string | number
  comment: string
}

const BlogDetailData = () => {
  const { posts, setLoading, addComment }: BlogContextProps =
    useContext(BlogContext)
  const pathName = usePathname()
  const getTitle = pathName?.split("/").pop() ?? ""
  const post = posts.find(
    (p) =>
      p.title
        ?.toLowerCase()
        .replace(/ /g, "-")
        .replace(/[^\w-]+/g, "") === getTitle
  )

  const [replyTxt, setReplyTxt] = useState("")

  const onSubmit = () => {
    if (!post?.id) return
    const newComment: BlogType & { postId: string } = {
      id: uniqueId("#comm_"),
      profile: {
        id: uniqueId("#USER_"),
        avatar: post.author?.avatar || "",
        name: post.author?.name || "",
        time: new Date().toISOString(),
      },
      comment: replyTxt,
      replies: [],
      postId: post.id,
    }
    addComment(post.id, newComment)
    setReplyTxt("")
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 700)
    return () => clearTimeout(timer)
  }, [setLoading])

  return (
    <>
      {post ? (
        <>
          <CardBox className="overflow-hidden p-0">
            <div className="relative">
              <div className="max-h-[440px] overflow-hidden">
                {post.coverImg && (
                  <Image
                    src={post.coverImg}
                    alt={post.title || "Blog cover"}
                    height={440}
                    width={1500}
                    className="w-full object-cover object-center"
                  />
                )}
              </div>
              <Badge variant={"gray"} className="absolute end-6 bottom-8">
                2 min Read
              </Badge>
            </div>
            <div className="-mt-11 flex w-fit items-center justify-between px-6">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={post.author?.avatar || ""}
                        alt={post.author?.name || "?"}
                      />
                      <AvatarFallback>
                        {post.author?.name?.[0] || "?"}
                      </AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>{post.author?.name}</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <div className="px-6 pb-6">
              <Badge variant="gray" className="mt-3">
                {post.category}
              </Badge>
              <h2 className="my-6 text-2xl md:text-4xl">{post.title}</h2>
              <div className="flex gap-3">
                <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
                  <Icon
                    icon="tabler:eye"
                    height="18"
                    className="text-foreground"
                  />
                  {post.view || 0}
                </div>
                <div className="flex items-center gap-2 text-[15px] text-muted-foreground">
                  <Icon
                    icon="tabler:message-2"
                    height="18"
                    className="text-foreground"
                  />{" "}
                  {post.comments?.length || 0}
                </div>
                <div className="ms-auto flex items-center gap-2 text-[15px] text-muted-foreground">
                  <GoDot size="16" className="text-foreground" />
                  <small>
                    {post.createdAt
                      ? format(new Date(post.createdAt), "E, MMM d")
                      : ""}
                  </small>
                </div>
              </div>
            </div>
          </CardBox>

          <CardBox className="mt-6">
            <h5 className="mb-2 text-xl">Post Comments</h5>
            <Textarea
              rows={4}
              value={replyTxt}
              onChange={(e) => setReplyTxt(e.target.value)}
              placeholder="Write your comment..."
            />
            <Button
              variant="default"
              className="mt-3 w-fit rounded-md"
              onClick={onSubmit}
            >
              Post Comment
            </Button>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <h5 className="text-xl">Comments</h5>
                <div className="bg-lightprimary dark:bg-lightprimary flex h-8 w-8 items-center justify-center rounded-full font-bold text-primary">
                  {post.comments?.length || 0}
                </div>
              </div>
              <div>
                {post.comments?.map((comment: BlogType) => (
                  <BlogComment
                    key={comment.id || comment.comment}
                    comment={comment}
                  />
                ))}
              </div>
            </div>
          </CardBox>
        </>
      ) : (
        <p className="py-6 text-center text-xl font-bold">No Post Found</p>
      )}
    </>
  )
}
export default BlogDetailData
