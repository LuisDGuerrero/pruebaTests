import PaidPost from "./paid-post";

class Megazine extends PaidPost {
  constructor(name, price, topic) {
    super(name, price);
    this.topic = topic;
  }
  get summary() {
    return super.summary + ` of ${this.topic}`;
  }
}
export { Megazine };
export default Megazine;
