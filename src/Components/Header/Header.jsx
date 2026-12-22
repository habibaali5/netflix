import styles from "./Header.module.css";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router";
// import { FaSearch, FaBell, FaUser } from "react-icons/fa";
// import { IoIosArrowDropdown } from "react-icons/io";
import {Search,Bell,User,ChevronDown} from "lucide-react"
import { useState, useEffect } from "react";
function Header() {
  const [dropDown, setdropDown] = useState(false);
  const [SearchOpen, setSearchOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  function toggleSearch() {
    setSearchOpen((prev) => !prev);
  }
  function toggleDropDown() {
    setdropDown((prev) => !prev);
  }
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`${styles.header} ${scroll ? styles.scrolled : ""}`}>
      <div className={styles.Container}>
        {/* Netflix logo */}
        <img className={styles.logo} src={logo} alt="netflix logo" />

        {/* navigation bar */}
        <nav className={styles.nav}>
          <Link className={styles.link} to="">
            Home
          </Link>
          <Link className={styles.link} to="">
            Tv show
          </Link>
          <Link className={styles.link} to="">
            Movies
          </Link>
          <Link className={styles.link} to="#">
            Now & popular
          </Link>
          <Link className={styles.link} to="">
            My list
          </Link>
          <Link className={styles.link} to="">
            browthe by language
          </Link>
        </nav>

        {/* right side of bar*/}
        <div className={styles.right}>
          {/* search */}
          <div className={styles.search}>
            <button className={styles.searchBtn} onClick={toggleSearch}>
              <Search size={20} />
            </button>
            {SearchOpen && (
              <input
                type="text"
                placeholder="movies title"
                className={styles.searchInput}
              />
            )}
          </div>
          {/* notification */}
          <button className={styles.notification}>
            <Bell size={20} />
            <span>4</span>
          </button>
          {/* profile */}
          <div className={styles.profile}>
            <button className={styles.profileBtn} onClick={toggleDropDown}>
              {/* user icon */}
              <div className={styles.userIcon}>
                <User size={20} />
              </div>
              {/* dropdown */}
              <ChevronDown size={20} />
              {dropDown && (
                <div className={styles.dropdown}>
                  <Link className={styles.dropDownlink}>account</Link>
                  <Link className={styles.dropDownlink}>help center</Link>
                  <hr />
                  <button className={styles.dropDownlink}>signout</button>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
