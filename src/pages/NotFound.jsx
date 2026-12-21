import { Link } from "react-router-dom";
import { socials } from "../data/socials";

export default function NotFound() {
  return (
    <div className="p-3 space-y-2">
      <p>Page not found.</p>
      <p>
        <Link className="text-blue-600" to="/editor">
          Go to the editor
        </Link>{" "}
        or check the{" "}
        <a className="text-blue-600" href={socials.docs}>
          docs
        </a>
        .
      </p>
    </div>
  );
}
