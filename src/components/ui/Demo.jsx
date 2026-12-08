/**
 * Marks placeholder content. Invisible by default; open any page with `?demo=1` to outline
 * every demo block so the client can see what still needs real data.
 */
export default function Demo({ as: Tag = 'div', when = true, children, className = '', ...rest }) {
  if (!when)
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  return (
    <Tag className={className} data-demo="" {...rest}>
      {children}
    </Tag>
  );
}
