export async function GETPermission() {
  const res = await fetch('http://169.254.83.107:3000/app/permissions.json');
  const json = await res.json();
  return json;
}
