import { v4 as uuidv4 } from "uuid";

function getOrderNumber() {
  const uuid = uuidv4();
  return uuid.slice(0, 7).toUpperCase();
}

export default getOrderNumber;
