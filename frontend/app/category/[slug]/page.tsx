'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Product {
  id: number;
  title: string;
  description: string;
}

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug;
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/${slug}`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, [slug]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Category: {slug}</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
