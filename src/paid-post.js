import Post from "./post.js";

class PaidPost extends Post {
  constructor(name, price) {
    super(name);
    this.price = price;
  }
}
export { PaidPost };
export default PaidPost;
