// import { db } from "../firebase";
// import {
//   collection,
//   doc,
//   getDoc,
//   getDocs,
//   query,
//   where,
// } from "firebase/firestore";

// export const getCollection = async ({ id }) => {
//   const data = await getDoc(doc(db, `collections/${id}`));
//   if (data.exists()) {
//     return data.data();
//   } else {
//     return null;
//   }
// };

// export const getCollections = async () => {
//   const list = await getDocs(collection(db, "collections"));
//   return list.docs.map((snap) => snap.data());
// };

import { db } from "../firebase";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";

// helper to convert Firestore timestamps to plain values
const serializeCollection = (data, id) => ({
  ...data,
  id,
  timestampCreate: data.timestampCreate?.toMillis?.() ?? null,
  timestampUpdate: data.timestampUpdate?.toMillis?.() ?? null,
});

export const getCollection = async ({ id }) => {
  const docSnap = await getDoc(doc(db, `collections/${id}`));
  if (docSnap.exists()) {
    return serializeCollection(docSnap.data(), id);
  }
  return null;
};

export const getCollections = async () => {
  const list = await getDocs(collection(db, "collections"));
  return list.docs.map((snap) => serializeCollection(snap.data(), snap.id));
};
