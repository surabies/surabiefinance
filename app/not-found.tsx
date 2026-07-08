import Image from "next/image"
import { Button } from "@/components/ui/button" // Sesuai perbaikan sebelumnya, tanpa kurung kurawal
import Link from "next/link"

export const Error = () => {
  return (
    <>
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Image
            src="/images/backgrounds/errorimg.svg"
            alt="error"
            className="mb-4 h-auto w-full max-w-[400px]" // Menambahkan h-auto dan membatasi lebar maksimal
            width={400}
            height={300}
            priority
          />
          <h1 className="text-ld mb-6 text-4xl">Opps!!!</h1>
          <h6 className="text-ld text-xl">
            This page you are looking for could not be found.
          </h6>

          {/* Perbaikan 3: Link membungkus Button & hapus metadata karena ini file client */}
          <Link href="/">
            <Button className="mx-auto mt-6">Go Back to Home</Button>
          </Link>
        </div>
      </div>
    </>
  )
}

export default Error
