"use client"

import FullLogo from "@/components/layout/shared/logo/FullLogo"
import CardBox from "../shared/CardBox"
import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export const Login = () => {
  return (
    <>
      <div className="bg-lightprimary flex h-screen w-full items-center justify-center">
        <div className="min-w-max md:min-w-[450px]">
          <CardBox>
            <div className="mb-4 flex justify-center">
              <FullLogo />
            </div>
            <p className="mb-6 text-center text-sm text-muted-foreground">
              Welcome to Tailwind-Admin
            </p>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="username1" className="font-medium">
                  Username
                </Label>
              </div>
              <Input
                id="username1"
                type="text"
                placeholder="Enter your username"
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
            <div className="my-6 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" checked />
                <Label
                  className="text-link text-sm font-normal"
                  htmlFor="remember"
                >
                  Remember this device
                </Label>
              </div>
              <Link
                href="#"
                className="hover:text-primaryemphasis text-sm font-medium text-primary"
              >
                Forgot Password ?
              </Link>
            </div>
            <Button className="w-full">
              <Link href="/">Sign In</Link>
            </Button>
            <div className="items center mt-6 flex flex-wrap justify-center gap-2">
              <p className="text-base font-medium text-muted-foreground">
                New to TailwindAdmin?
              </p>
              <Link
                href="/auth/register"
                className="hover:text-primaryemphasis text-sm font-medium text-primary"
              >
                Create an account
              </Link>
            </div>
          </CardBox>
        </div>
      </div>
    </>
  )
}
