import User from "./user.js";

class Client extends User {
  constructor(name, billing = 0) {
    super(name);
    this.billing = Math.round(billing * 100) / 100;
  }
  incremento(precio) {
    this.billing = Math.round((this.billing + precio) * 100) / 100;
    return this.billing;
  }
  notify(publicacion) {
    if (typeof publicacion.price === "number") {
      this.incremento(publicacion.price);
    }
    return super.notify(publicacion);
  }
}

export { Client };
export default Client;
