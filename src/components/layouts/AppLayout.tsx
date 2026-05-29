import Sidebar from "../navigation/Sidebar";
import Image from "next/image";
import { profileImg, LetterIcon, BellIcon, MagGlassIcon } from "@/app/assets";

type AppLayoutProps = {
  children: React.ReactNode;
};

export const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content-wrapper">
        <header className="header">
          <div className="header-search">
            <MagGlassIcon className="header-search-icon" />
            <input
              type="text"
              className="header-search-input"
              placeholder="Search task..."
            />
          </div>

          <div className="header-right-column">
            <div className="header-icon-group">
              <button className="header-icon-btn">
                <LetterIcon className="header-icon" />
                <span className="header-icon-badge" />
              </button>
              <button className="header-icon-btn">
                <BellIcon className="header-icon" />
              </button>
            </div>

            <div className="header-user">
              <Image
                className="header-user-avatar"
                src={profileImg}
                alt="User avatar"
                width={40}
                height={40}
              />
              <div className="header-user-info">
                <p className="header-user-name">Hasan Mahmud</p>
                <p className="header-user-email">hasan@gmail.com</p>
              </div>
            </div>
          </div>
        </header>

        <main className="main">{children}</main>
      </div>
    </div>
  );
};
