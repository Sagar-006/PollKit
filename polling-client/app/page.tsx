import  Footer  from "@/components/footer";
import Hero from "@/components/Hero";
import MainNavbar from "@/components/MainNavbar";


export default function Home() {
 return (
   <div className="min-h-screen bg-background text-foreground">
    <MainNavbar/>
     <Hero />
     <Footer />
   </div>
 );
  
}
