import { contact } from "@/lib/projects";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} Peter Adedokun. Built in Lagos.</p>
        <ul className="flex gap-6">
          <li><a href={contact.github} target="_blank" rel="noopener noreferrer" data-magnetic className="inline-block py-3 hover:text-ink">GitHub</a></li>
          <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" data-magnetic className="inline-block py-3 hover:text-ink">LinkedIn</a></li>
          <li><a href={`mailto:${contact.email}`} data-magnetic className="inline-block py-3 hover:text-ink">Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
