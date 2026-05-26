import { useEffect, useState } from 'react';

export const useRole = () => {
  const [role, setRole] = useState(localStorage.getItem('glam-role') || null);
  useEffect(() => { if (role) localStorage.setItem('glam-role', role); }, [role]);
  return { role, setRole };
};
