import { IoMdStarHalf } from "react-icons/io";
import { MdOutlineStar, MdOutlineStarBorder } from "react-icons/md";

export function renderStars(rating) {
    return Array.from({ length: 5 }, (_, i) => {
      const star = i + 1;
  
      if (star <= rating) return <MdOutlineStar key={i} />;
      if (star - 0.5 <= rating) return <IoMdStarHalf key={i} />;
      return <MdOutlineStarBorder key={i} />;
    });
  }
  