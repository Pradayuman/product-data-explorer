'use client';

import { useEffect, useState } from 'react';

interface NavItem {
  id: number;
  title: string;
  slug: string;
}

export default function NavBar() {
  const [navItems, setNavItems] = useState<NavItem[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/navigation`)
      .then(res => res.json())
      .then(data => setNavItems(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <nav style={{ background: '#333', color: '#fff', padding: '10px' }}>
      <ul style={{ display: 'flex', gap: '15px', listStyle: 'none' }}>
        {navItems.map(item => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </nav>
  );
}
