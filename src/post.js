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

  attach() {}
  detach() {}
}

export { Post };
export default Post;
