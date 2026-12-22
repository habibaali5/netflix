import React from "react";
import styles from "./Card.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function Card({movie}) {
  let genres = ["Advanchur", "Action", "Thriller"];
  return (
    <div className={styles.cardWrapper}>
      <img
        src={`${IMAGE_BASE}${movie?.poster_path}`}
        alt="posterimage?"
        className={styles.poster}
      />
      {/* hover */}
      <div className={styles.hoverCard}>
        {/* img */}
        <img
          src={`${IMAGE_BASE}${movie?.poster_path}`}
          alt="hoverimage"
          className={styles.hoverImage}
        />
        {/* badge */}
        <div className={styles.badge}>badge</div>
        {/* button */}
        <div className={styles.buttonsRow}>
          <FaCirclePlay color="white" size={40} className={styles.circlBtn} />
          <BsPlusCircle color="white" size={40} className={styles.circlBtn} />
          <GoCheckCircleFill
            color="white"
            size={40}
            className={styles.circlBtn}
          />
          <IoIosArrowDropdownCircle
            color="white"
            size={40}
            className={styles.circleButtonSmall}
          />
        </div>
        {/*  meta data */}
        <div className={styles.metaRow}>
          <span className={styles.tag}>U/A 16+</span>
          <span className={styles.tag}>Movie</span>
          <span className={styles.tag}>HD</span>
        </div>
        {/* gener */}
        <div className={styles.genres}>
          {genres?.map((g, index) => {
            return (
              <span key={index}>
                {g}
                {index < genres.length - 1 && (
                  <span className={styles.dot}>• </span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Card;
