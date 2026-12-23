
import  Footer  from "@/components/landing-page-components/Footer";
import Hero from "@/components/landing-page-components/Hero";
import MainNavbar from "@/components/landing-page-components/MainNavbar";


export default function Home() {
 return (
   <div className="min-h-screen bg-background text-foreground">

    <MainNavbar/>
     <Hero />

     <Footer />
   </div>
 );
  
}
