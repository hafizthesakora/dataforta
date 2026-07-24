import Link from "next/link";
import { icons } from "@/lib/data";
import Icon from "./Icon";

export default function SolutionCard({ solution }) {
  return (
    <Link href={`/solutions/${solution.slug}`} className="df-card">
      <span className="df-card__icon">
        <Icon path={icons[solution.icon]} size={26} />
      </span>
      <h3>{solution.title}</h3>
      <p>{solution.excerpt}</p>
      <span className="df-card__more">
        Learn more <Icon name="arrow" size={16} />
      </span>
    </Link>
  );
}
