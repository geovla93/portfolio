export type NavLink = {
  label: string;
  hash: string;
};

export const navLinks = [
  { label: "Work", hash: "projects" },
  { label: "Experience", hash: "experience" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
] as const satisfies NavLink[];
