import Client from "./client.js";
import Post from "./post.js";

class PaidPost extends Post {
  constructor(name, price) {
    super(name);
    this.price = price;
  }
  /* attach(user) {
    if (user instanceof Client && !this.#subscribers.includes(user)) {
      this.#subscribers.push(user);
    }
  } */
}

export { PaidPost };
export default PaidPost;
