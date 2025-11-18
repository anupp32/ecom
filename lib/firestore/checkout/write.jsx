import { db } from "../firebase";
import { collection, doc, getDoc, setDoc, Timestamp } from "firebase/firestore";

export const createCheckoutAndGetURL = async ({ uid, products, address }) => {
  const checkoutId = doc(collection(db, `ids`)).id;

  const ref = doc(db, `users/${uid}/checkout_sessions/${checkoutId}`);

  let line_items = [];

  products.forEach((item) => {
    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: item?.product?.title ?? "",
          description: item?.product?.shortDescription ?? "",
          images: [
            item?.product?.featureImageURL ??
              `${process.env.NEXT_PUBLIC_DOMAIN}/logo.png`,
          ],
          metadata: {
            productId: item?.id,
          },
        },
        unit_amount: item?.product?.salePrice * 100,
      },
      quantity: item?.quantity ?? 1,
    });
  });

  await setDoc(ref, {
    id: checkoutId,
    payment_method_types: ["card"],
    mode: "payment",
    line_items: line_items,
    metadata: {
      checkoutId: checkoutId,
      uid: uid,
      address: JSON.stringify(address),
    },
    success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-success?checkout_id=${checkoutId}`,
    // success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-success?checkout_id=${checkoutId}&uid=${uid}`,
    cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-failed?checkout_id=${checkoutId}`,
  });

  await new Promise((res) => setTimeout(res, 2000));

  const checkoutSession = await getDoc(ref);

  if (!checkoutSession?.exists()) {
    throw new Error("Checkout Session Not Found");
  }

  if (checkoutSession?.data()?.error?.message) {
    throw new Error(checkoutSession?.data()?.error?.message);
  }

  const url = checkoutSession.data()?.url;

  if (url) {
    return url;
  } else {
    await new Promise((res) => setTimeout(res, 3000));

    const checkoutSession = await getDoc(ref);

    if (checkoutSession?.data()?.error?.message) {
      throw new Error(checkoutSession?.data()?.error?.message);
    }

    if (checkoutSession.data()?.url) {
      return checkoutSession.data()?.url;
    } else {
      await new Promise((res) => setTimeout(res, 5000));

      const checkoutSession = await getDoc(ref);

      if (checkoutSession?.data()?.error?.message) {
        throw new Error(checkoutSession?.data()?.error?.message);
      }

      if (checkoutSession.data()?.url) {
        return checkoutSession.data()?.url;
      } else {
        throw new Error("Something went wrong! Please Try Again");
      }
    }
  }
};

export const createCheckoutCODAndGetId = async ({ uid, products, address }) => {
  const checkoutId = `cod_${doc(collection(db, `ids`)).id}`;

  const ref = doc(db, `users/${uid}/checkout_sessions_cod/${checkoutId}`);

  let line_items = [];

  products.forEach((item) => {
    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: item?.product?.title ?? "",
          description: item?.product?.shortDescription ?? "",
          images: [
            item?.product?.featureImageURL ??
              `${process.env.NEXT_PUBLIC_DOMAIN}/logo.png`,
          ],
          metadata: {
            productId: item?.id,
          },
        },
        unit_amount: item?.product?.salePrice * 100,
      },
      quantity: item?.quantity ?? 1,
    });
  });

  await setDoc(ref, {
    id: checkoutId,
    line_items: line_items,
    metadata: {
      checkoutId: checkoutId,
      uid: uid,
      address: JSON.stringify(address),
    },
    createdAt: Timestamp.now(),
  });

  return checkoutId;
};

// import { db } from "../firebase";
// import { collection, doc, getDoc, setDoc, Timestamp } from "firebase/firestore";

// export const createCheckoutAndGetURL = async ({ uid, products, address }) => {
//   const checkoutId = doc(collection(db, `ids`)).id;
//   const ref = doc(db, `users/${uid}/checkout_sessions/${checkoutId}`);

//   const line_items = products.map((item) => ({
//     price_data: {
//       currency: "inr",
//       product_data: {
//         name: item?.product?.title ?? "",
//         description: item?.product?.shortDescription ?? "",
//         images: [
//           item?.product?.featureImageURL ??
//             `${process.env.NEXT_PUBLIC_DOMAIN}/logo.png`,
//         ],
//         metadata: { productId: item?.id },
//       },
//       unit_amount: item?.product?.salePrice * 100,
//     },
//     quantity: item?.quantity ?? 1,
//   }));

//   await setDoc(ref, {
//     id: checkoutId,
//     payment_method_types: ["card"],
//     mode: "payment",
//     line_items,
//     metadata: {
//       checkoutId,
//       uid,
//       address: JSON.stringify(address),
//     },
//     success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-success?checkout_id=${checkoutId}&uid=${uid}`,
//     cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-failed?checkout_id=${checkoutId}&uid=${uid}`,
//   });

//   // wait for Stripe extension to attach session.url
//   await new Promise((res) => setTimeout(res, 2000));
//   let checkoutSession = await getDoc(ref);

//   if (!checkoutSession.exists()) throw new Error("Checkout Session Not Found");
//   if (checkoutSession.data()?.error?.message)
//     throw new Error(checkoutSession.data().error.message);

//   let url = checkoutSession.data()?.url;

//   if (url) return url;

//   // retry a few times if url is not yet available
//   for (let delay of [3000, 5000]) {
//     await new Promise((res) => setTimeout(res, delay));
//     checkoutSession = await getDoc(ref);

//     if (checkoutSession.data()?.error?.message)
//       throw new Error(checkoutSession.data().error.message);

//     url = checkoutSession.data()?.url;
//     if (url) return url;
//   }

//   throw new Error("Something went wrong! Please Try Again");
// };

// export const createCheckoutCODAndGetId = async ({ uid, products, address }) => {
//   const checkoutId = `cod_${doc(collection(db, `ids`)).id}`;
//   const ref = doc(db, `users/${uid}/checkout_sessions_cod/${checkoutId}`);

//   const line_items = products.map((item) => ({
//     price_data: {
//       currency: "inr",
//       product_data: {
//         name: item?.product?.title ?? "",
//         description: item?.product?.shortDescription ?? "",
//         images: [
//           item?.product?.featureImageURL ??
//             `${process.env.NEXT_PUBLIC_DOMAIN}/logo.png`,
//         ],
//         metadata: { productId: item?.id },
//       },
//       unit_amount: item?.product?.salePrice * 100,
//     },
//     quantity: item?.quantity ?? 1,
//   }));

//   await setDoc(ref, {
//     id: checkoutId,
//     line_items,
//     metadata: {
//       checkoutId,
//       uid,
//       address: JSON.stringify(address),
//     },
//     createdAt: Timestamp.now(),
//     success_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-success?checkout_id=${checkoutId}&uid=${uid}`,
//     cancel_url: `${process.env.NEXT_PUBLIC_DOMAIN}/checkout-failed?checkout_id=${checkoutId}&uid=${uid}`,
//   });

//   return checkoutId;
// };
