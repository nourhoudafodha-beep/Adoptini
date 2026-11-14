import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';
export default function useReports() {
  const [list, setList] = useState([]);
  useEffect(() => onSnapshot(query(collection(db, 'reports'), orderBy('createdAt', 'desc')),
    (s) => setList(s.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => console.warn(e)), []);
  return list;
}
