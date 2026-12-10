import { ArrowUpRight } from "lucide-react";
export default function Button({ href, children, secondary = false }) {
  return (
    <a className={"cta " + (secondary ? "secondary" : "")} href={href}>
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}
