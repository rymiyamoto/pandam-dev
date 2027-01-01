import Blog from "../assets/icons/blog.svg";
import GitHub from "../assets/icons/github.svg";
import X from "../assets/icons/x.svg";

export const icons = { x: X, github: GitHub, blog: Blog };

export type IconName = keyof typeof icons;
