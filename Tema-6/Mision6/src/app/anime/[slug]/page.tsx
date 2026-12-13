// La carpeta [slug] recoge cualquier palabra que vaya después de /anime/
// Por lo que esta page será común a todos los animes que recojamos de la API 

// Solicitaremos a la API un anime especifico
export default async function FichaAnime({ params }: PageProps<"/anime/[slug]">) {
  //params trae lo que se escribió en la dirección. Es una promesa, por eso esperamos con await
  const { slug } = await params;
  return <h1 className="text-3xl font-black">Has pedido el anime: {slug}</h1>;
}