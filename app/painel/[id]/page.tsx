import { redirect } from 'next/navigation'

export default async function PainelPedidoRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(`/conta/pedidos/${id}`)
}
