export function pageFrom(params) {
  const page = Number.parseInt(params.get("page"), 10);
  return page >= 1 && page <= 500 ? page : 1;
}
