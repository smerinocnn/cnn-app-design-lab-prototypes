import logo from "../assets/cnn-logo.svg";
import queue from "../assets/tab-queue.svg";
import person from "../assets/tab-person.svg";
import search from "../assets/tab-search.svg";

export function TabBar({ tab, onToday, onVideo, onYou, onSearch }) {
  return (
    <nav className="tabbar" aria-label="CNN">
      <div className="tab-pill">
        <button className="tab tab-logo" aria-label="CNN" aria-pressed={tab === "today"} onClick={onToday}>
          <img src={logo} alt="" />
        </button>
        <button className="tab" aria-label="Video" aria-pressed={tab === "video"} onClick={onVideo}>
          <img src={queue} alt="" />
        </button>
        <button className="tab" aria-label="You" aria-pressed={tab === "you"} onClick={onYou}>
          <img src={person} alt="" />
        </button>
      </div>
      <button className="tab-search" aria-label="Search, news concierge" aria-pressed={tab === "search"} onClick={onSearch}>
        <img src={search} alt="" />
      </button>
    </nav>
  );
}
