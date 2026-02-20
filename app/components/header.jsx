import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="w-full pt-5npm run  px-8 flex items-center justify-end">
          <div className="bg-white rounded-full pr-4 p-1">
              <Button className="rounded-full py-5">PROJECTS</Button>
              <Button variant="ghost">PROFILE</Button>
        </div>
    </header>
  );
}