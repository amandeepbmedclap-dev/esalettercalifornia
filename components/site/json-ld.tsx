/** Server-rendered JSON-LD. One <script> per graph, `<` escaped against XSS. */
export function JsonLd({ data, id }: { data: object | null | undefined; id?: string }) {
  if (!data) return null;
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
