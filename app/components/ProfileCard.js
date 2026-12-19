import styles from "./ProfileCard.module.css";

export default function ProfileCard({
  name,
  role,
  email,
  location,
  initials,
  accentColor = "#6366f1",
  available = false,
  featured = false,
}) {
  const cardClasses = [
    styles.card,
    "transition duration-200 hover:-translate-y-1 hover:shadow-xl",
    featured ? "ring-2 ring-offset-2" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      aria-label={`${name}'s profile`}
      className={cardClasses}
      style={{ "--accent-color": accentColor }}
    >
      <div className={styles.identity}>
        <div className={styles.avatar} style={{ backgroundColor: accentColor }} aria-hidden="true">
          {initials}
        </div>
        <div className={styles.person}>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.role}>{role}</p>
        </div>
      </div>

      <div className={styles.details}>
        <p className="m-0">
          <span className="font-semibold text-zinc-700">Email:</span> {email}
        </p>
        <p className="m-0">
          <span className="font-semibold text-zinc-700">Location:</span> {location}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            available ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-700"
          }`}
        >
          {available ? "Available" : "Busy"}
        </span>
        {featured && (
          <span className={`text-xs font-bold uppercase tracking-wider ${styles.accentText}`}>
            Featured
          </span>
        )}
      </div>

      <a className={`${styles.contact} transition-opacity hover:opacity-85`} href={`mailto:${email}`}>
        Contact {name.split(" ")[0]}
      </a>
    </article>
  );
}
