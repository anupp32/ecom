// import { db } from "../firebase";
// import {
//   collection,
//   doc,
//   getDoc,
//   getDocs,
//   orderBy,
//   query,
//   where,
// } from "firebase/firestore";

// export const getProduct = async ({ id }) => {
//   const data = await getDoc(doc(db, `products/${id}`));
//   if (data.exists()) {
//     return data.data();
//   } else {
//     return null;
//   }
// };

// export const getFeaturedProducts = async () => {
//   const list = await getDocs(
//     query(collection(db, "products"), where("isFeatured", "==", true))
//   );
//   return list.docs.map((snap) => snap.data());
// };

// export const getProducts = async () => {
//   const list = await getDocs(
//     query(collection(db, "products"), orderBy("timestampCreate", "desc"))
//   );
//   return list.docs.map((snap) => snap.data());
// };

// export const getProductsByCategory = async ({ categoryId }) => {
//   const list = await getDocs(
//     query(
//       collection(db, "products"),
//       orderBy("timestampCreate", "desc"),
//       where("categoryId", "==", categoryId)
//     )
//   );
//   return list.docs.map((snap) => snap.data());
// };

import { db } from "../firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";

// Helper to convert Firestore Timestamps to milliseconds
const serializeProduct = (data, id) => ({
  ...data,
  id,
  timestampCreate: data.timestampCreate?.toMillis?.() ?? null,
  timestampUpdate: data.timestampUpdate?.toMillis?.() ?? null,
});

export const getProduct = async ({ id }) => {
  const snap = await getDoc(doc(db, `products/${id}`));
  if (snap.exists()) {
    return serializeProduct(snap.data(), snap.id);
  }
  return null;
};

export const getFeaturedProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), where("isFeatured", "==", true))
  );
  return list.docs.map((snap) => serializeProduct(snap.data(), snap.id));
};

export const getProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), orderBy("timestampCreate", "desc"))
  );
  return list.docs.map((snap) => serializeProduct(snap.data(), snap.id));
};

export const getProductsByCategory = async ({ categoryId }) => {
  const list = await getDocs(
    query(
      collection(db, "products"),
      where("categoryId", "==", categoryId),
      orderBy("timestampCreate", "desc")
    )
  );
  return list.docs.map((snap) => serializeProduct(snap.data(), snap.id));
};
