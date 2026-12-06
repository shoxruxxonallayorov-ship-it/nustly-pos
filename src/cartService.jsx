import {collection, getDocs, writeBatch} from "firebase/firestore";
import {firebaseCloudFirestoreDB} from "./firebase_config";

export async function clearCart() {
    const snap = await getDocs(collection(firebaseCloudFirestoreDB, "nustly-cart"));
    if (snap.empty) return;
    const batch = writeBatch(firebaseCloudFirestoreDB);
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
}