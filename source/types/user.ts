export interface UserAddress {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  address: UserAddress;
  university: string;
  company: {
    department: string;
    name: string;
    title: string;
  };
  role: string;
}

export type DemoAccount = {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  image: string;
  role: string;
};

export type ProfileRow = { label: string; value: string | number | undefined };

export type ProfileSection = { title: string; rows: ProfileRow[] };