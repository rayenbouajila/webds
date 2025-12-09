import {Person} from './person';

export class Admin extends Person {
  constructor(id: string, name: string) {
    super(id, name, 'Admin');
  }

  describe(): string {
    return `Admin (${this.id}): ${this.name}`;
  }
}
