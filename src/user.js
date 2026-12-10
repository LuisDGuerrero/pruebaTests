class User {
  name;

  constructor(name) {
    this.name = name;
  }
  notify(pubicacion) {
    return this.read(pubicacion.summary);
  }
  read(text) {
    return `${this.name} is reading ${text}`;
  }
}

export { User };
export default User;
