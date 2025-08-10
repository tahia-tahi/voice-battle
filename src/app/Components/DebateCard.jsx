import Image from "next/image";
import Link from "next/link";

export default function DebateCard({ debate }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800">
      {debate.image && (
        <div className="relative w-full h-48 rounded-t-lg overflow-hidden">
          <Image
            src={debate.image}
            alt={debate.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      )}

      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{debate.title}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
          {debate.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-3">
          {debate.tags?.map((tag) => (
            <span
              key={tag}
              className="bg-blue-200 text-blue-800 text-xs font-medium px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/debates/${debate._id}`}
          className="inline-block text-primary font-semibold hover:underline"
        >
          View Debate &rarr;
        </Link>
      </div>
    </div>
  );
}
