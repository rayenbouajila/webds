import {Person} from './person';

export class User extends Person {
  constructor(id: string, name: string) {
    super(id, name, 'User');
  }

  describe(): string {
    return `Utilisateur (${this.id}): ${this.name}`;
  }
}
