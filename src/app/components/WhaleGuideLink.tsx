import Link from 'next/link'

const labels: Record<string, string> = {
  mirissa: 'Best months for whale watching in Mirissa',
  trincomalee: 'When to watch blue whales in Trincomalee',
  kalpitiya: 'Dolphin and whale watching seasons in Kalpitiya',
  'coastal-escape': 'Plan your whale watching morning in Mirissa',
  'wildlife-safari': 'Check whale watching seasons before your final morning in Mirissa',
  'honeymoon-bliss': 'When to plan a whale watching trip on the south coast',
}

export default function WhaleGuideLink({ id }: { id: string }) {
  const label = labels[id]
  if (!label) return null
  return (
    <Link href="/blog/whales" style={{
      display: 'inline-block', padding: '12px 0', color: '#a4122d',
      font: '600 1rem/1.55 var(--font-body)', textDecoration: 'underline',
      textUnderlineOffset: '4px',
    }}>
      {label}
    </Link>
  )
}
