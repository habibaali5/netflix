import { Play, Info, Clover } from "lucide-react";
import Bannerlogo from "../../assets/image/logo.png";
import styles from "./Banner.module.css";
import { useEffect, useState } from "react";
import { movieInstance } from "../../utility/MovieInstance";
import requests from "../../utility/request";
const BANNER_BASE= "https://image.tmdb.org/t/p/original/"
function Banner() {
  const [bannerimg, setbannerimg] = useState({});
// console.log(bannerimg)
  useEffect(() => {
    async function fetchBanner() {
      const responses = await movieInstance.get(requests.fetchNetflixOriginals);
      setbannerimg(
        responses.data.results[
          Math.floor(Math.random() * responses.data.results.length)
        ],
      );
    }
    fetchBanner();
  }, []);

 function truncate(str, n) {
   return str?.length > n ? str.substr(0, n - 1) + "..." : str;
 }

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "Cover",
        backgroundImage: `url("${BANNER_BASE}${bannerimg.backdrop_path}")`,
      }}
    >
      <div className={styles.content}>
        <img src={Bannerlogo} alt="bannerlogo" className={styles.logo} />

        <h1 className={styles.title}>{bannerimg?.original_name}</h1>

        <h1 className={styles.desc}>
          {/* {bannerimg?.overview} */}
          {truncate(bannerimg?.overview, 120)}
        </h1>

        <div className={styles.buttonContainer}>
          <button className={styles.button}>
            <Play size={20} />
            play
          </button>
          <button className={styles.button}>
            <Info size={20} />
            mylist
          </button>
        </div>
      </div>
      <div className={styles.fadeBtm}></div>
       
    </div>
  );
}

export default Banner;
