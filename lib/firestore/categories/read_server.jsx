// import { db } from "../firebase";
// import { doc, collection, getDoc, getDocs } from "firebase/firestore";

// export const getCategory = async ({ id }) => {
//   const data = await getDoc(doc(db, `categories/${id}`));
//   if (data.exists()) {
//     return data.data();
//   } else {
//     return null;
//   }
// };

// export const getCategories = async () => {
//   const list = await getDocs(collection(db, "categories"));
//   return list.docs.map((snap) => snap.data());
// };

import { db } from "../firebase";
import { doc, collection, getDoc, getDocs } from "firebase/firestore";

// helper to convert Firestore timestamps to plain values
const serializeCategory = (data, id) => ({
  ...data,
  id,
  timestampCreate: data.timestampCreate?.toMillis?.() ?? null,
  timestampUpdate: data.timestampUpdate?.toMillis?.() ?? null,
});

export const getCategory = async ({ id }) => {
  const docSnap = await getDoc(doc(db, `categories/${id}`));
  if (docSnap.exists()) {
    return serializeCategory(docSnap.data(), id);
  }
  return null;
};

export const getCategories = async () => {
  const list = await getDocs(collection(db, "categories"));
  return list.docs.map((snap) => serializeCategory(snap.data(), snap.id));
};
