import type { User, ProfileRow, ProfileSection } from "@/types/user";

function clean(rows: ProfileRow[]): ProfileRow[] {
    return rows.filter((row) => row.value !== undefined && row.value !== "");
}

export function buildProfileSections(user: User): ProfileSection[] {
  return [
    {
      title: "sections.personal",
      rows: clean([
        { label: "fields.username", value: user.username },
        { label: "fields.maidenName", value: user.maidenName },
        { label: "fields.age", value: user.age },
        { label: "fields.gender", value: user.gender },
        { label: "fields.birthDate", value: user.birthDate },
        { label: "fields.university", value: user.university },
      ]),
    },
    {
      title: "sections.contact",
      rows: clean([
        { label: "fields.email", value: user.email },
        { label: "fields.phone", value: user.phone },
      ]),
    },
    {
      title: "sections.address",
      rows: clean([
        { label: "fields.street", value: user.address.address },
        { label: "fields.city", value: user.address.city },
        { label: "fields.state", value: user.address.state },
        { label: "fields.postalCode", value: user.address.postalCode },
        { label: "fields.country", value: user.address.country },
      ]),
    },
    {
      title: "sections.work",
      rows: clean([
        { label: "fields.company", value: user.company.name },
        { label: "fields.title", value: user.company.title },
        { label: "fields.department", value: user.company.department },
      ]),
    },
  ];
}
