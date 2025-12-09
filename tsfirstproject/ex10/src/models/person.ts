export type Role = 'User' | 'Admin';

export abstract class Person {
  id: string;
  name: string;
  role: Role;
  constructor(id: string, name: string, role: Role) {
    this.id = id;
    this.name = name;
    this.role = role;
  }
  abstract describe(): string;
}
