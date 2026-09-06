
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import LandingForm from "../LandingForm";

export default function Hero (){

  return (
    <>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 flex flex-col lg:flex-row items-center gap-14">
        {/* Left — copy */}
        <div className="flex-1 space-y-6">
          <Badge variant="secondary" className="text-xs font-medium">
            Free to get started
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
            Ask anything.
            <br />
            <span className="text-muted-foreground font-normal">
              Get answers fast.
            </span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
            Create a poll in seconds, share the link, and watch results roll in
            live. No sign-in needed to vote.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Create your first poll
              </Button>
            </Link>
          </div>
        </div>

        {/* Right — interactive demo poll */}
        <LandingForm/>
      </section>
    
    </>
  )
}