import { Button } from "@/components/ui/button";
import { siteConfig } from "@/configs/site";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="h-full flex flex-col space-y-4 items-center justify-center text-muted-foreground pt-32 pb-60">
      <h1 className="text-4xl">404</h1>
      <div>Trang không tồn tại</div>
      <Button
        asChild
        aria-label="back-home"
        className="bg-gray-300 text-gray-800 hover:text-white transition-colors"
      >
        <Link href={siteConfig.paths.home()}>Quay lại trang chủ</Link>
      </Button>
    </main>
  );
}
