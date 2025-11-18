import { db } from "../firebase";
import { doc, collection, getDoc, getDocs } from "firebase/firestore";

export const getAdmin = async ({ id }) => {
  const data = await getDoc(doc(db, `admins/${id}`));
  if (data.exists()) {
    return data.data();
  } else {
    return null;
  }
};

export const getAdmins = async () => {
  const list = await getDocs(collection(db, "admins"));
  return list.docs.map((snap) => snap.data());
};
