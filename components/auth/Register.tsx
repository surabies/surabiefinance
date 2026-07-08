"use client"

import FullLogo from "@/components/layout/shared/logo/FullLogo"
import CardBox from "../shared/CardBox"
import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export const Register = () => {
  return (
    <>
      <div className="bg-lightprimary flex h-screen w-full items-center justify-center">
        <div className="min-w-max md:min-w-[450px]">
          <CardBox>
            <div className="mb-4 flex justify-center">
              <FullLogo />
            </div>
            <p className="mb-6 text-center text-sm text-muted-foreground">
              Your Social Campaigns
            </p>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name1" className="font-medium">
                  Name
                </Label>
              </div>
              <Input
                id="name1"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email1" className="font-medium">
                  Email
                </Label>
              </div>
              <Input
                id="email1"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="mt-6">
              <div className="mb-2 block">
                <Label htmlFor="password1" className="font-medium">
                  Password
                </Label>
              </div>
              <Input
                id="password1"
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>
            <Button className="mt-6 w-full">
              <Link href="/">Sign Up</Link>
            </Button>
            <div className="items center mt-6 flex flex-wrap justify-center gap-2">
              <p className="text-base font-medium text-muted-foreground">
                Already have an account?
              </p>
              <Link
                href="/auth/login"
                className="hover:text-primaryemphasis text-sm font-medium text-primary"
              >
                Sign In
              </Link>
            </div>
          </CardBox>
        </div>
      </div>
    </>
  )
}
