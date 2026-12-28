import SectionHeading from "./SectionHeading";
import Image from "next/image";
import styles from "./TechStack.module.css";
type TechStackType = { id: number; name: string; image: string };

interface TechStackProps {
  data: TechStackType[];
}

const logoOffsets = ["translate-y-1", "-translate-y-2", "translate-y-2", "translate-y-0"];

function logoSource(image: string) {
  // Trim empty margins on Cloudinary uploads without modifying the original file.
  return image.replace(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/,
    "$1e_trim:10/"
  );
}

export default function TechStack({ data }: TechStackProps) {
  const logos = data.filter((tool) => tool.image?.trim());
  const rowCount = Math.min(3, logos.length);
  const rows = Array.from({ length: rowCount }, (_, i) =>
    logos.slice(Math.round(i * logos.length / rowCount), Math.round((i + 1) * logos.length / rowCount))
  );
  return (
    <section id="techstack-accordion">
      <SectionHeading number="05" title="Tools & Technologies" />

      {logos.length ? (
        <div className={styles.marquee}>
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.row}>
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy} className={styles.track}
                  style={{ animationDuration: `${Math.max(6, row.length) * 5}s` }}>
                  {row.map((tool, index) => (
                    <li key={tool.id} className={`w-28 shrink-0 sm:w-36 ${logoOffsets[index % logoOffsets.length]}`}>
                      <Image
                        src={logoSource(tool.image)}
                        alt={tool.name}
                        width={144}
                        height={80}
                        className="h-16 w-full object-contain mix-blend-multiply grayscale contrast-150 sm:h-20"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-gray-500">
          Belum ada tools dan teknologi.
        </p>
      )}
    </section>
  );
}
