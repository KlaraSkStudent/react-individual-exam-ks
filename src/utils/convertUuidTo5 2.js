import { v4 as uuidv4 } from "uuid";

function convertUuidTo5() {
  const uuid = uuidv4();
  return uuid.slice(0, 5).toUpperCase();
}

export default convertUuidTo5;
