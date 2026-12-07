import type { User, ProfileRow, ProfileSection } from "@/types/user";

function clean(rows: ProfileRow[]): ProfileRow[] {
    return rows.filter((row) => row.value !== undefined && row.value !== "");
}

export function buildProfileSections(user: User): ProfileSection[] {
  return [
    {
      title: "Personal",
      rows: clean([
        { label: "Username", value: user.username },
        { label: "Maiden name", value: user.maidenName },
        { label: "Age", value: user.age },
        { label: "Gender", value: user.gender },
        { label: "Birth date", value: user.birthDate },
        { label: "University", value: user.university },
      ]),
    },
    {
      title: "Contact",
      rows: clean([
        { label: "Email", value: user.email },
        { label: "Phone", value: user.phone },
      ]),
    },
    {
      title: "Address",
      rows: clean([
        { label: "Street", value: user.address.address },
        { label: "City", value: user.address.city },
        { label: "State", value: user.address.state },
        { label: "Postal code", value: user.address.postalCode },
        { label: "Country", value: user.address.country },
      ]),
    },
    {
      title: "Work",
      rows: clean([
        { label: "Company", value: user.company.name },
        { label: "Title", value: user.company.title },
        { label: "Department", value: user.company.department },
      ]),
    },
  ];
}
