import avatarImg from "../assets/avatar.png";
import EmailLink from "./EmailLink";
import LocalTime from "./LocalTime";

function Sidebar() {
  return (
    <div className="sidebar__main">
      <div className="sidebar__profile">
        <img className="sidebar__avatar" src={avatarImg} alt="" />
        <LocalTime />
      </div>

      <div className="sidebar__heading-group">
        <h1 className="sidebar__title">
          Visual x Graphics
          <br />
          Designer
        </h1>
        <p className="sidebar__desc">
          I&apos;m Mano Iluezi-Ogbaudu, a designer based in Lagos, Nigeria. I
          create visuals that people genuinely connect with. <br /> Over the
          years I&apos;ve worked with clients like{" "}
          <a href="https://drohealth.com/" target="_blank" rel="noreferrer">
            DRO Health
          </a>
          ,{" "}
          <a href="https://www.ttcuk.church/" target="_blank" rel="noreferrer">
            TTC UK
          </a>
          ,{" "}
          <a href="https://semicolon.africa/" target="_blank" rel="noreferrer">
            Semicolon
          </a>
          , and businesses across different industries.
          <br />
          <br />
          Say hi on{" "}
          <a
            href="https://twitter.com/onowomano"
            target="_blank"
            rel="noreferrer"
          >
            Twitter
          </a>{" "}
          or send an <EmailLink /> if you want to talk.
        </p>
      </div>
    </div>
  );
}

export default Sidebar;
