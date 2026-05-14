import { db } from "../firebase/config";
import { collection, onSnapshot, doc, updateDoc, setDoc } from "firebase/firestore";
import sampleTraffic from "../data/sampleTrafficData";

const junctionRef = collection(db, "junctions");

// Real-time listener for traffic junctions
export const subscribeToTraffic = (callback) => {
  return onSnapshot(junctionRef, (snapshot) => {
    if (snapshot.empty) {
      callback(sampleTraffic);
      return;
    }

    const junctions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(junctions);
  }, (error) => {
    console.warn('Traffic listener error, falling back to sample data:', error);
    callback(sampleTraffic);
  });
};

export const seedDemoTraffic = async () => {
  const writes = sampleTraffic.map((junction) => {
    const docRef = doc(db, "junctions", junction.id);
    return setDoc(docRef, junction);
  });
  await Promise.all(writes);
};

// Update signal mode (Manual vs AI)
export const toggleJunctionMode = async (id, currentMode) => {
  const docRef = doc(db, "junctions", id);
  return await updateDoc(docRef, { autoOptimize: !currentMode });
};