// resources/js/Pages/Posts/Show.jsx
import React from 'react';
import { usePage, Link } from '@inertiajs/inertia-react';

export default function Show() {
  const { props } = usePage();
  const { post } = props;

  return (
    <div>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
      <Link href="/posts">Back</Link>
    </div>
  );
}
