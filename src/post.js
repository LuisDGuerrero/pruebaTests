import User from "./user.js";

class Post {
  #subscribers;
  #number = 0;
  constructor(name) {
    this.name = name;
    this.#subscribers = [];
  }

  get summary() {
    return `${this.name} publication number ${this.#number}`;
  }

  getSubscribers() {
    return this.#subscribers.map((subscriber) => subscriber.name).join(",");
  }

  attach(user) {
    if (user instanceof User && !this.#subscribers.includes(user)) {
      this.#subscribers.push(user);
    }
  }

  detach(user) {
    this.#subscribers = this.#subscribers.filter((sub) => sub !== user);
  }

  publish() {
    this.#number += 1;
    return this.#subscribers.map((subscriber) => subscriber.notify(this));
  }
}

export { Post };
export default Post;
