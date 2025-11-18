// import { db } from "../firebase";
// import { doc, collection, getDoc, getDocs } from "firebase/firestore";

// export const getBrand = async ({ id }) => {
//   const data = await getDoc(doc(db, `brands/${id}`));
//   if (data.exists()) {
//     return data.data();
//   } else {
//     return null;
//   }
// };

// export const getBrands = async () => {
//   const list = await getDocs(collection(db, "brands"));
//   return list.docs.map((snap) => snap.data());
// };

import { db } from "../firebase";
import { doc, collection, getDoc, getDocs } from "firebase/firestore";

export const getBrand = async ({ id }) => {
  const snap = await getDoc(doc(db, `brands/${id}`));
  if (snap.exists()) {
    const data = snap.data();
    return {
      id: snap.id,
      name: data.name || "",
      imageURL: data.imageURL || "",
      timestampCreate: data.timestampCreate?.seconds
        ? data.timestampCreate.seconds * 1000 // convert to ms
        : null,
    };
  }
  return null;
};

export const getBrands = async () => {
  const list = await getDocs(collection(db, "brands"));
  return list.docs.map((snap) => {
    const data = snap.data();
    return {
      id: snap.id,
      name: data.name || "",
      imageURL: data.imageURL || "",
      timestampCreate: data.timestampCreate?.seconds
        ? data.timestampCreate.seconds * 1000 // convert to ms
        : null,
    };
  });
};
