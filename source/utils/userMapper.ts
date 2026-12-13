import type { User } from "@/types/user";

export function toUser(raw: User): User {
  return {
    id: raw.id,
    firstName: raw.firstName,
    lastName: raw.lastName,
    maidenName: raw.maidenName,
    age: raw.age,
    gender: raw.gender,
    email: raw.email,
    phone: raw.phone,
    username: raw.username,
    birthDate: raw.birthDate,
    image: raw.image,
    university: raw.university,
    role: raw.role,
    address: {
      address: raw.address.address,
      city: raw.address.city,
      state: raw.address.state,
      postalCode: raw.address.postalCode,
      country: raw.address.country,
    },
    company: {
      name: raw.company.name,
      title: raw.company.title,
      department: raw.company.department,
    },
  };
}