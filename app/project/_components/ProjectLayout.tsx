import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

type Props = {
  username?: string;
  className: string;
  containerClass: string;
  children: React.ReactNode;
};

export default function ProjectLayout({ username, className, containerClass, children }: Props) {
  return (
    <div className={className}>
      <div className={containerClass}>
        <div className="mb-8">
          <Link
            href={username ? `/${encodeURIComponent(username)}#projects` : "/#projects"}
            className="group inline-flex items-center gap-3 text-gray-600 transition-colors duration-200 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
            <FaArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span className="font-medium">Back to Projects</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
