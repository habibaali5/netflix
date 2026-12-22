import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.css";

const socialLinks = [
  {
    icon: FaFacebookF,
    label: "Facebook",
    url: "https://www.facebook.com/netflix",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    url: "https://www.instagram.com/netflix",
  },
  {
    icon: FaTwitter,
    label: "Twitter",
    url: "https://twitter.com/netflix",
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    url: "https://www.youtube.com/user/NewOnNetflix",
  },
];

const footerColumns = [
  [
    { label: "Audio Description", href: "#" },
    { label: "Investor Relations", href: "#" },
    { label: "Legal Notices", href: "#" },
  ],
  [
    { label: "Help Centre", href: "#" },
    { label: "Jobs", href: "#" },
    { label: "Cookie Preferences", href: "#" },
  ],
  [
    { label: "Gift Cards", href: "#" },
    { label: "Terms of Use", href: "#" },
    { label: "Corporate Information", href: "#" },
  ],
  [
    { label: "Media Centre", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Social media icons */}
        <div className={styles.socialLinks}>
          {socialLinks.map(({ icon: Icon, label, url }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={styles.socialLink}
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Footer link columns */}
        <nav className={styles.footerLinks} aria-label="Footer navigation">
          {footerColumns.map((column, index) => (
            <ul className={styles.linkColumn} key={index}>
              {column.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        {/* Copyright */}
        <p className={styles.copyright}>© 1997–2026 Netflix, Inc.</p>
      </div>
    </footer>
  );
}

export default Footer;
