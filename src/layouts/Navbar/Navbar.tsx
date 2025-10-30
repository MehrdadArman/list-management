import UserProfile from "@/assets/images/user-profile@2x.png";
import { Button } from "@/components/ui/button";
import { Settings, MoreVertical, Home, Users, Calendar } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-10  bg-background/80 backdrop-blur rounded-[70px] mb-8">
      <div className="mx-auto px-8 flex items-center gap-4">
        <nav className="ml-auto flex items-center gap-3 text-sm text-muted-foreground">
          <Button variant="default">
            <Home />
            Home
          </Button>
          <Button variant="link">
            <Users />
            Careers
          </Button>
          <Button variant="link">
            <Calendar />
            About
          </Button>
          <Button variant="link">
            <Calendar />
            Contact us
          </Button>
        </nav>
        <div className="ml-auto">
          <div className="flex items-center gap-2 rounded-full bg-card/90  px-3 py-2">
            <img
              src={UserProfile}
              alt="Doctor avatar"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="flex flex-col leading-tight">
              <span className=" text-sm   font-semibold text-foreground">
                Mehrdad Arman
              </span>
            </div>
            <div className="mx-2 h-10 w-px bg-border" />
            <div className="flex items-center">
              <button className="inline-flex items-center justify-center rounded-full p-2 hover:bg-accent hover:text-accent-foreground focus:outline-none">
                <Settings className="h-5 w-5 text-foreground" />
              </button>
              <button className="inline-flex items-center justify-center rounded-full p-2 hover:bg-accent hover:text-accent-foreground focus:outline-none">
                <MoreVertical className="h-5 w-5 text-foreground" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
