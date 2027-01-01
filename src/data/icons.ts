import Blog from "../assets/icons/blog.svg";
import GitHub from "../assets/icons/github.svg";
import Twitter from "../assets/icons/twitter.svg";

// SVG の色は currentColor にする（直書きするとダークで見えなくなる）
export const icons = { twitter: Twitter, github: GitHub, blog: Blog };

export type IconName = keyof typeof icons;
