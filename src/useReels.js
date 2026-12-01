import { useEffect, useState } from 'react';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';
export default function useReels(n = 8) {
  const [list, setList] = useState([]);
  useEffect(() => onSnapshot(query(collection(db, 'reels'), orderBy('createdAt', 'desc'), limit(n)),
    (s) => setList(s.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {}), [n]);
  return list;
}
