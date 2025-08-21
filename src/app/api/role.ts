/* export async function GETRoles() {
  console.log("roless...");
  const res = await fetch('http://localhost:3000/app/json/roles.json');
  const json = await res.json();
  return json;
}
 */

import type { InferGetStaticPropsType, GetStaticProps } from 'next'
 
type Role = {
    id: string;
    name: string;
    description?: string;
}
 
export const getStaticProps = (async (context) => {
  const res = await fetch('http://localhost:3000/app/json/roles.json')
  const json = await res.json()
  return { props: { repo: json } }
}) satisfies GetStaticProps<{
  repo: Role
}>
 
export default function Page({
  repo,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return repo.name
}