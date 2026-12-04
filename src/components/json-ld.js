import React from 'react';
import Head from 'next/head';

// Renders a JSON-LD graph into <head>. Kept as its own component because every
// page that needs structured data otherwise repeats the same dangerouslySet
// incantation.
export default function JsonLd({ data }) {
  return (
    <Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    </Head>
  );
}
