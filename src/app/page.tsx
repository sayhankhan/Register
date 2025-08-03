import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Handshake, UserPlus, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Join Our Mission to Make a Difference
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Welcome to the Registration Gateway. We are thrilled you're considering joining our team of dedicated interns and volunteers. Your skills and passion can help us create a lasting impact.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/register">
                      Register Now
                      <UserPlus className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/admin">
                      Admin Login
                      <ShieldCheck className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <img
                src="https://placehold.co/600x600.png"
                width="600"
                height="600"
                alt="Hero"
                data-ai-hint="team collaboration"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Our Opportunities</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Find Your Place with Us</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We offer a variety of roles where your talents can shine. Explore our areas of interest and find the perfect fit to contribute your skills and grow with us.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
              <Card>
                <CardHeader>
                  <CardTitle>Development</CardTitle>
                  <CardDescription>Shape the future of our digital tools and platforms.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Web, mobile, and backend development opportunities.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Design</CardTitle>
                  <CardDescription>Create compelling and user-friendly experiences.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>UI/UX, graphic design, and brand identity projects.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle>Marketing</CardTitle>
                  <CardDescription>Spread our message and engage with our community.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>Social media, content creation, and campaign strategy roles.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Registration Gateway. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
